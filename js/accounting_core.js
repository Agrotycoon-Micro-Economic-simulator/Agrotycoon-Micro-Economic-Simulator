/* Agrotycoon accounting domain core.
 * Deterministic accrual, double-entry ledger. Currency amounts are integer
 * minor units (IDR uses whole rupiah). Posted journals are immutable.
 */
(function(root) {
  "use strict";

  const ACCOUNT_TYPES = new Set(["asset", "liability", "equity", "revenue", "expense"]);
  const normalSide = type => type === "asset" || type === "expense" ? "debit" : "credit";
  const clone = value => JSON.parse(JSON.stringify(value));

  class AccountingError extends Error {
    constructor(code, message) { super(message); this.name = "AccountingError"; this.code = code; }
  }

  class AccountingLedger {
    constructor(options = {}) {
      this.currency = String(options.currency || "IDR");
      this.accounts = new Map();
      this.journals = [];
      this.journalIds = new Set();
      this.idempotencyKeys = new Map();
      this.closedPeriods = new Set();
      (options.accounts || AccountingLedger.defaultChartOfAccounts()).forEach(account => this.addAccount(account));
    }

    static defaultChartOfAccounts() {
      return [
        { code: "1000", name: "Kas dan Bank", type: "asset", statement: "balance", cashFlow: "cash" },
        { code: "1100", name: "Piutang Usaha", type: "asset", statement: "balance" },
        { code: "1200", name: "Persediaan Bahan Baku", type: "asset", statement: "balance" },
        { code: "1210", name: "Persediaan Barang Dalam Proses", type: "asset", statement: "balance" },
        { code: "1220", name: "Persediaan Barang Jadi", type: "asset", statement: "balance" },
        { code: "1290", name: "Penyisihan Penurunan Nilai Persediaan", type: "asset", contra: true, statement: "balance" },
        { code: "1500", name: "Aset Tetap", type: "asset", statement: "balance" },
        { code: "1590", name: "Akumulasi Penyusutan", type: "asset", contra: true, statement: "balance" },
        { code: "2000", name: "Utang Usaha", type: "liability", statement: "balance" },
        { code: "2100", name: "Utang Bank", type: "liability", statement: "balance" },
        { code: "2200", name: "Utang Pajak", type: "liability", statement: "balance" },
        { code: "3000", name: "Modal Disetor", type: "equity", statement: "balance" },
        { code: "3100", name: "Saldo Laba", type: "equity", statement: "balance" },
        { code: "3200", name: "Prive dan Dividen", type: "equity", contra: true, statement: "balance" },
        { code: "4000", name: "Penjualan", type: "revenue", statement: "income" },
        { code: "4010", name: "Retur dan Diskon Penjualan", type: "revenue", contra: true, statement: "income" },
        { code: "5000", name: "Harga Pokok Penjualan", type: "expense", statement: "income" },
        { code: "6000", name: "Beban Tenaga Kerja", type: "expense", statement: "income" },
        { code: "6100", name: "Beban Utilitas", type: "expense", statement: "income" },
        { code: "6200", name: "Beban Sewa", type: "expense", statement: "income" },
        { code: "6300", name: "Beban Penyusutan", type: "expense", statement: "income" },
        { code: "6400", name: "Beban Kerusakan dan Susut", type: "expense", statement: "income" },
        { code: "7000", name: "Beban Bunga", type: "expense", statement: "income" },
        { code: "7100", name: "Beban Pajak Penghasilan", type: "expense", statement: "income" }
      ];
    }

    addAccount(account) {
      if (!account || !/^\d{3,6}$/.test(String(account.code || ""))) throw new AccountingError("INVALID_ACCOUNT", "Kode akun harus 3–6 digit.");
      if (!String(account.name || "").trim()) throw new AccountingError("INVALID_ACCOUNT", "Nama akun wajib diisi.");
      if (!ACCOUNT_TYPES.has(account.type)) throw new AccountingError("INVALID_ACCOUNT_TYPE", "Jenis akun tidak dikenal.");
      const code = String(account.code);
      if (this.accounts.has(code)) throw new AccountingError("DUPLICATE_ACCOUNT", "Kode akun sudah digunakan: " + code);
      this.accounts.set(code, Object.freeze({
        code, name: String(account.name), type: account.type,
        contra: account.contra === true,
        statement: account.statement || (["revenue", "expense"].includes(account.type) ? "income" : "balance"),
        cashFlow: account.cashFlow || null,
        active: account.active !== false
      }));
      return this.accounts.get(code);
    }

    closePeriod(period) {
      const key = String(period || "").trim();
      if (!key) throw new AccountingError("INVALID_PERIOD", "Periode wajib diisi.");
      this.closedPeriods.add(key);
      return true;
    }

    post(journal) {
      if (!journal || typeof journal !== "object") throw new AccountingError("INVALID_JOURNAL", "Jurnal harus berupa objek.");
      const id = String(journal.id || "").trim();
      const period = String(journal.period || "").trim();
      const date = String(journal.date || "").trim();
      const description = String(journal.description || "").trim();
      const lines = journal.lines;
      if (!id || !period || !date || !description || !Array.isArray(lines) || lines.length < 2) {
        throw new AccountingError("INCOMPLETE_JOURNAL", "Jurnal memerlukan id, periode, tanggal, keterangan, dan minimal dua baris.");
      }
      const key = journal.idempotencyKey == null ? null : String(journal.idempotencyKey);
      if (key && this.idempotencyKeys.has(key)) {
        const prior = this.idempotencyKeys.get(key);
        if (prior === id) return clone(this.journals.find(item => item.id === id));
        throw new AccountingError("IDEMPOTENCY_CONFLICT", "Kunci idempotensi sudah dipakai transaksi lain.");
      }
      if (this.journalIds.has(id)) throw new AccountingError("DUPLICATE_JOURNAL", "ID jurnal sudah pernah diposting.");
      if (this.closedPeriods.has(period)) throw new AccountingError("PERIOD_CLOSED", "Periode " + period + " sudah ditutup.");

      let totalDebit = 0;
      let totalCredit = 0;
      const normalized = lines.map((line, index) => {
        const code = String(line.accountCode || "");
        const account = this.accounts.get(code);
        if (!account || !account.active) throw new AccountingError("UNKNOWN_ACCOUNT", "Akun tidak ditemukan/tidak aktif pada baris " + (index + 1) + ": " + code);
        const debit = line.debit == null ? 0 : line.debit;
        const credit = line.credit == null ? 0 : line.credit;
        if (!Number.isSafeInteger(debit) || !Number.isSafeInteger(credit) || debit < 0 || credit < 0 || (debit === 0) === (credit === 0)) {
          throw new AccountingError("INVALID_AMOUNT", "Setiap baris harus memiliki tepat satu nilai debit atau kredit berupa integer non-negatif.");
        }
        totalDebit += debit;
        totalCredit += credit;
        if (!Number.isSafeInteger(totalDebit) || !Number.isSafeInteger(totalCredit)) throw new AccountingError("AMOUNT_OVERFLOW", "Total jurnal melampaui batas integer aman.");
        return Object.freeze({ accountCode: code, accountName: account.name, debit, credit, memo: String(line.memo || "") });
      });
      if (totalDebit !== totalCredit) throw new AccountingError("UNBALANCED_JOURNAL", "Jurnal tidak seimbang: debit " + totalDebit + ", kredit " + totalCredit + ".");
      const posted = Object.freeze({
        id, period, date, description,
        entityId: String(journal.entityId || "player-company"),
        source: String(journal.source || "manual"),
        sourceTransactionId: journal.sourceTransactionId == null ? null : String(journal.sourceTransactionId),
        idempotencyKey: key,
        currency: this.currency,
        totalDebit, totalCredit,
        status: "posted",
        lines: Object.freeze(normalized)
      });
      this.journals.push(posted);
      this.journalIds.add(id);
      if (key) this.idempotencyKeys.set(key, id);
      return clone(posted);
    }

    reverse(journalId, reversalId, date, period, reason) {
      const original = this.journals.find(item => item.id === journalId);
      if (!original) throw new AccountingError("JOURNAL_NOT_FOUND", "Jurnal asal tidak ditemukan.");
      if (this.journalIds.has(String(reversalId))) throw new AccountingError("DUPLICATE_JOURNAL", "ID jurnal pembalik sudah digunakan.");
      return this.post({
        id: reversalId, period, date,
        description: "Pembalik " + journalId + ": " + String(reason || original.description),
        entityId: original.entityId, source: "reversal", sourceTransactionId: journalId,
        lines: original.lines.map(line => ({ accountCode: line.accountCode, debit: line.credit, credit: line.debit, memo: "Pembalikan: " + line.memo }))
      });
    }

    accountBalance(accountCode, options = {}) {
      const account = this.accounts.get(String(accountCode));
      if (!account) throw new AccountingError("UNKNOWN_ACCOUNT", "Akun tidak ditemukan: " + accountCode);
      const journals = this._select(options);
      let debit = 0, credit = 0;
      journals.forEach(journal => journal.lines.forEach(line => {
        if (line.accountCode === account.code) { debit += line.debit; credit += line.credit; }
      }));
      const raw = normalSide(account.type) === "debit" ? debit - credit : credit - debit;
      return account.contra ? -raw : raw;
    }

    trialBalance(options = {}) {
      const selected = this._select(options);
      return Array.from(this.accounts.values()).filter(account => account.active).map(account => {
        let debit = 0, credit = 0;
        selected.forEach(journal => journal.lines.forEach(line => {
          if (line.accountCode === account.code) { debit += line.debit; credit += line.credit; }
        }));
        return { accountCode: account.code, accountName: account.name, type: account.type, debit, credit, balance: normalSide(account.type) === "debit" ? debit - credit : credit - debit };
      }).filter(row => row.debit || row.credit);
    }

    incomeStatement(options = {}) {
      const rows = this.trialBalance(options).filter(row => ["revenue", "expense"].includes(row.type));
      const revenue = rows.filter(row => row.type === "revenue").reduce((sum, row) => sum + row.balance, 0);
      const expenses = rows.filter(row => row.type === "expense").reduce((sum, row) => sum + row.balance, 0);
      return { currency: this.currency, revenue, expenses, netIncome: revenue - expenses, rows };
    }

    balanceSheet(options = {}) {
      const rows = this.trialBalance(options).filter(row => ["asset", "liability", "equity"].includes(row.type));
      const sum = type => rows.filter(row => row.type === type).reduce((total, row) => total + row.balance, 0);
      const assets = sum("asset");
      const liabilities = sum("liability");
      const equityBeforeCurrentEarnings = sum("equity");
      const currentEarnings = this.incomeStatement(options).netIncome;
      const equity = equityBeforeCurrentEarnings + currentEarnings;
      return { currency: this.currency, assets, liabilities, equity, currentEarnings, liabilitiesAndEquity: liabilities + equity, balanced: assets === liabilities + equity, rows };
    }

    _select(options) {
      const period = options.period == null ? null : String(options.period);
      const entityId = options.entityId == null ? null : String(options.entityId);
      return this.journals.filter(journal => (!period || journal.period === period) && (!entityId || journal.entityId === entityId));
    }

    toSnapshot() {
      return {
        currency: this.currency,
        accounts: Array.from(this.accounts.values()).map(account => clone(account)),
        journals: this.journals.map(journal => clone(journal)),
        closedPeriods: Array.from(this.closedPeriods)
      };
    }

    static fromSnapshot(snapshot = {}) {
      if (!snapshot || typeof snapshot !== "object" || !Array.isArray(snapshot.journals || [])) {
        throw new AccountingError("INVALID_SNAPSHOT", "Snapshot ledger tidak valid.");
      }
      const accounts = Array.isArray(snapshot.accounts) && snapshot.accounts.length ? snapshot.accounts : undefined;
      const ledger = new AccountingLedger({ currency: snapshot.currency || "IDR", accounts });
      (snapshot.journals || []).forEach(journal => {
        if (!journal || !Array.isArray(journal.lines)) throw new AccountingError("INVALID_SNAPSHOT", "Jurnal dalam snapshot tidak valid.");
        ledger.post({
          id: journal.id, period: journal.period, date: journal.date, description: journal.description,
          entityId: journal.entityId, source: journal.source, sourceTransactionId: journal.sourceTransactionId,
          idempotencyKey: journal.idempotencyKey,
          lines: journal.lines.map(line => ({
            accountCode: line.accountCode, debit: line.debit, credit: line.credit, memo: line.memo
          }))
        });
      });
      (Array.isArray(snapshot.closedPeriods) ? snapshot.closedPeriods : []).forEach(period => ledger.closePeriod(period));
      return ledger;
    }

    audit(options = {}) {
      const journals = this._select(options);
      const unbalanced = journals.filter(journal => journal.totalDebit !== journal.totalCredit);
      const ids = new Set();
      const duplicates = journals.filter(journal => ids.has(journal.id) || !ids.add(journal.id));
      const trial = this.trialBalance(options);
      const totalDebit = trial.reduce((sum, row) => sum + row.debit, 0);
      const totalCredit = trial.reduce((sum, row) => sum + row.credit, 0);
      const balanceSheet = this.balanceSheet(options);
      return { journalCount: journals.length, totalDebit, totalCredit, journalsBalanced: unbalanced.length === 0, trialBalanceBalanced: totalDebit === totalCredit, balanceSheetBalanced: balanceSheet.balanced, unbalancedJournalIds: unbalanced.map(item => item.id), duplicateJournalIds: duplicates.map(item => item.id) };
    }
  }

  root.AgroAccountingCore = { AccountingLedger, AccountingError };
  if (typeof module !== "undefined" && module.exports) module.exports = root.AgroAccountingCore;
})(typeof globalThis !== "undefined" ? globalThis : this);
