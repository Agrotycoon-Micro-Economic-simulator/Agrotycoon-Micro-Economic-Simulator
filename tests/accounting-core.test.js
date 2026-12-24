const test = require("node:test");
const assert = require("node:assert/strict");
const { AccountingLedger, AccountingError } = require("../js/accounting_core.js");

function seedLedger() {
  const ledger = new AccountingLedger();
  ledger.post({
    id: "capital-001", period: "2026-12", date: "2026-12-01",
    description: "Setoran modal awal", source: "capital",
    lines: [
      { accountCode: "1000", debit: 50000000 },
      { accountCode: "3000", credit: 50000000 }
    ]
  });
  return ledger;
}

test("posts balanced journals and rejects unbalanced entries without mutation", () => {
  const ledger = seedLedger();
  assert.equal(ledger.journals.length, 1);
  assert.throws(() => ledger.post({
    id: "bad-001", period: "2026-12", date: "2026-12-02", description: "Jurnal tidak seimbang",
    lines: [{ accountCode: "1000", debit: 10000 }, { accountCode: "4000", credit: 9000 }]
  }), error => error instanceof AccountingError && error.code === "UNBALANCED_JOURNAL");
  assert.equal(ledger.journals.length, 1);
  assert.equal(ledger.audit().journalsBalanced, true);
});

test("recognizes sales, COGS and operating costs in accrual statements", () => {
  const ledger = seedLedger();
  ledger.post({
    id: "purchase-001", period: "2026-12", date: "2026-12-02", description: "Beli bahan baku",
    lines: [{ accountCode: "1200", debit: 1200000 }, { accountCode: "1000", credit: 1200000 }]
  });
  ledger.post({
    id: "sale-001", period: "2026-12", date: "2026-12-03", description: "Penjualan dan pengakuan HPP",
    lines: [
      { accountCode: "1000", debit: 2000000 },
      { accountCode: "4000", credit: 2000000 },
      { accountCode: "5000", debit: 700000 },
      { accountCode: "1200", credit: 700000 }
    ]
  });
  ledger.post({
    id: "rent-001", period: "2026-12", date: "2026-12-03", description: "Beban sewa terutang",
    lines: [{ accountCode: "6200", debit: 100000 }, { accountCode: "2000", credit: 100000 }]
  });
  const income = ledger.incomeStatement({ period: "2026-12" });
  assert.equal(income.revenue, 2000000);
  assert.equal(income.expenses, 800000);
  assert.equal(income.netIncome, 1200000);
  const bs = ledger.balanceSheet({ period: "2026-12" });
  assert.equal(bs.assets, 51300000);
  assert.equal(bs.liabilities, 100000);
  assert.equal(bs.equity, 51200000);
  assert.equal(bs.balanced, true);
});

test("loan disbursement is liability, principal repayment is not expense, interest is expense", () => {
  const ledger = seedLedger();
  ledger.post({
    id: "loan-draw-001", period: "2026-12", date: "2026-12-04", description: "Pencairan kredit",
    lines: [{ accountCode: "1000", debit: 10000000 }, { accountCode: "2100", credit: 10000000 }]
  });
  ledger.post({
    id: "loan-payment-001", period: "2026-12", date: "2026-12-30", description: "Angsuran pokok dan bunga",
    lines: [
      { accountCode: "2100", debit: 800000 },
      { accountCode: "7000", debit: 100000 },
      { accountCode: "1000", credit: 900000 }
    ]
  });
  assert.equal(ledger.accountBalance("2100"), 9200000);
  assert.equal(ledger.incomeStatement().netIncome, -100000);
  assert.equal(ledger.balanceSheet().balanced, true);
});

test("enforces idempotency, duplicate IDs and closed-period controls", () => {
  const ledger = seedLedger();
  const journal = {
    id: "sale-idem", idempotencyKey: "sale:order:77", period: "2026-12",
    date: "2026-12-05", description: "Penjualan",
    lines: [{ accountCode: "1000", debit: 1000 }, { accountCode: "4000", credit: 1000 }]
  };
  ledger.post(journal);
  assert.equal(ledger.post(journal).id, "sale-idem");
  assert.throws(() => ledger.post({ ...journal, id: "sale-idem-2" }), error => error.code === "IDEMPOTENCY_CONFLICT");
  assert.throws(() => ledger.post({ ...journal, idempotencyKey: null }), error => error.code === "DUPLICATE_JOURNAL");
  ledger.closePeriod("2026-12");
  assert.throws(() => ledger.post({
    id: "late", period: "2026-12", date: "2026-12-31", description: "Late",
    lines: [{ accountCode: "1000", debit: 10 }, { accountCode: "4000", credit: 10 }]
  }), error => error.code === "PERIOD_CLOSED");
});

test("reversal is posted as a new balanced journal", () => {
  const ledger = seedLedger();
  ledger.reverse("capital-001", "capital-reversal", "2026-12-02", "2026-12", "Koreksi setoran");
  assert.equal(ledger.accountBalance("1000"), 0);
  assert.equal(ledger.accountBalance("3000"), 0);
  assert.equal(ledger.journals.length, 2);
  assert.equal(ledger.audit().journalsBalanced, true);
});

test("prevents malformed account lines and non-integer currency amounts", () => {
  const ledger = seedLedger();
  assert.throws(() => ledger.post({
    id: "fraction", period: "2026-12", date: "2026-12-06", description: "Nilai pecahan",
    lines: [{ accountCode: "1000", debit: 1.5 }, { accountCode: "4000", credit: 1.5 }]
  }), error => error.code === "INVALID_AMOUNT");
  assert.throws(() => ledger.post({
    id: "unknown", period: "2026-12", date: "2026-12-06", description: "Akun salah",
    lines: [{ accountCode: "9999", debit: 100 }, { accountCode: "4000", credit: 100 }]
  }), error => error.code === "UNKNOWN_ACCOUNT");
});


test("contra accounts carry negative statement balances for contra assets and revenue", () => {
  const ledger = new AccountingLedger();
  ledger.post({
    id: "contra-accounting-001", period: "2026-12", date: "2026-12-10",
    description: "Penjualan, retur, dan penyisihan nilai",
    lines: [
      { accountCode: "1000", debit: 1000 },
      { accountCode: "4000", credit: 1000 },
      { accountCode: "4010", debit: 200 },
      { accountCode: "1000", credit: 200 },
      { accountCode: "1200", debit: 500 },
      { accountCode: "1290", credit: 50 },
      { accountCode: "1000", credit: 450 }
    ]
  });
  const rows = ledger.trialBalance();
  assert.equal(rows.find(row => row.accountCode === "4010").balance, -200);
  assert.equal(rows.find(row => row.accountCode === "1290").balance, -50);
  assert.equal(ledger.incomeStatement().revenue, 800);
  assert.equal(ledger.balanceSheet().assets, 800);
  assert.equal(ledger.balanceSheet().balanced, true);
});

test("accounting ledger snapshot restores journals, idempotency and closed periods", () => {
  const ledger = seedLedger();
  ledger.post({
    id: "snapshot-purchase", idempotencyKey: "snapshot:purchase:1", period: "2026-12",
    date: "2026-12-02", description: "Pembelian persediaan", source: "procurement",
    lines: [{ accountCode: "1200", debit: 250000 }, { accountCode: "1000", credit: 250000 }]
  });
  ledger.closePeriod("2026-11");
  const restored = AccountingLedger.fromSnapshot(ledger.toSnapshot());
  assert.equal(restored.journals.length, 2);
  assert.equal(restored.accountBalance("1200"), 250000);
  assert.equal(restored.post({
    id: "snapshot-purchase", idempotencyKey: "snapshot:purchase:1", period: "2026-12",
    date: "2026-12-02", description: "Pembelian persediaan",
    lines: [{ accountCode: "1200", debit: 250000 }, { accountCode: "1000", credit: 250000 }]
  }).id, "snapshot-purchase");
  assert.throws(() => restored.post({
    id: "closed-period-journal", period: "2026-11", date: "2026-11-30",
    description: "Tidak boleh posting", lines: [{ accountCode: "1000", debit: 1 }, { accountCode: "4000", credit: 1 }]
  }), error => error.code === "PERIOD_CLOSED");
  assert.equal(restored.audit().journalsBalanced, true);
});
