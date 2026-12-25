/* Government fiscal ledger.
 * Uses the shared double-entry AccountingLedger. No tax rates, subsidies,
 * spending amounts, debt or opening treasury are invented by this module.
 * Experimental events can be recorded but are not runtime-approved policy.
 */
(function(root){
  "use strict";

  const accountingApi=root.AgroAccountingCore||
    (typeof module!=="undefined"&&module.exports?require("./accounting_core.js"):null);
  if(!accountingApi||!accountingApi.AccountingLedger) throw new Error("AgroAccountingCore must load before government fiscal engine");
  const {AccountingLedger}=accountingApi;
  const approvalResolverApi=root.AgroOwnerApprovalResolver||(typeof module!=="undefined"&&module.exports?require("./owner_approval_resolver.js"):null);
  const defaultApprovalResolver=approvalResolverApi&&typeof approvalResolverApi.createResolver==="function"?approvalResolverApi.createResolver():null;
  const clone=value=>JSON.parse(JSON.stringify(value));
  const nonBlank=value=>typeof value==="string"&&value.trim().length>0;
  const integerPositive=value=>Number.isSafeInteger(value)&&value>0;

  class FiscalError extends Error{
    constructor(code,message){super(message);this.name="FiscalError";this.code=code;}
  }

  const EXTRA_ACCOUNTS=Object.freeze([
    {code:"1230",name:"Persediaan Cadangan Pangan Pemerintah",type:"asset",statement:"balance"},
    {code:"1240",name:"Persediaan Barang Impor Pemerintah",type:"asset",statement:"balance"},
    {code:"1510",name:"Aset Infrastruktur Publik",type:"asset",statement:"balance"},
    {code:"2300",name:"Utang Bunga Pemerintah",type:"liability",statement:"balance"},
    {code:"3300",name:"Dana Awal Pemerintah",type:"equity",statement:"balance"},
    {code:"1110",name:"Piutang Pajak Pemerintah",type:"asset",statement:"balance"},
    {code:"4020",name:"Penerimaan Pajak",type:"revenue",statement:"income"},
    {code:"4030",name:"Penerimaan Bea dan Tarif",type:"revenue",statement:"income"},
    {code:"4040",name:"Penerimaan Negara Bukan Pajak",type:"revenue",statement:"income"},
    {code:"4050",name:"Pengembalian Pajak",type:"revenue",contra:true,statement:"income"},
    {code:"5100",name:"Beban Subsidi",type:"expense",statement:"income"},
    {code:"5200",name:"Beban Transfer Pemerintah",type:"expense",statement:"income"},
    {code:"5300",name:"Kerugian Persediaan Cadangan",type:"expense",statement:"income"},
    {code:"5400",name:"Beban Infrastruktur",type:"expense",statement:"income"}
  ]);

  const POSTINGS=Object.freeze({
    opening_treasury:[["1000","debit"],["3300","credit"]],
    tax_assessed:[["1110","debit"],["4020","credit"]],
    tax_collected:[["1000","debit"],["1110","credit"]],
    tariff_collected:[["1000","debit"],["4030","credit"]],
    non_tax_revenue:[["1000","debit"],["4040","credit"]],
    tax_refunded:[["4050","debit"],["1000","credit"]],
    subsidy_paid:[["5100","debit"],["1000","credit"]],
    procurement_paid:[["1230","debit"],["1000","credit"]],
    import_paid:[["1240","debit"],["1000","credit"]],
    infrastructure_acquired:[["1510","debit"],["1000","credit"]],
    infrastructure_expense_paid:[["5400","debit"],["1000","credit"]],
    transfer_paid:[["5200","debit"],["1000","credit"]],
    interest_accrued:[["7000","debit"],["2300","credit"]],
    interest_paid:[["7000","debit"],["1000","credit"]],
    interest_settled:[["2300","debit"],["1000","credit"]],
    debt_issued:[["1000","debit"],["2100","credit"]],
    debt_principal_repaid:[["2100","debit"],["1000","credit"]],
    inventory_loss:[["5300","debit"],["1230","credit"]]
  });

  const CASH_OUT=new Set([
    "tax_refunded","subsidy_paid","procurement_paid","import_paid",
    "infrastructure_acquired","infrastructure_expense_paid","transfer_paid",
    "interest_paid","interest_settled","debt_principal_repaid"
  ]);

  function defaultGovernmentAccounts(){
    return AccountingLedger.defaultChartOfAccounts().concat(EXTRA_ACCOUNTS.map(clone));
  }

  function calculateTax(input){
    const x=input||{};
    if(!integerPositive(x.baseAmount)) throw new FiscalError("INVALID_TAX_BASE","Tax base must be a positive integer in the ledger currency.");
    if(typeof x.rate!=="number"||!Number.isFinite(x.rate)||x.rate<=0||x.rate>1) throw new FiscalError("INVALID_TAX_RATE","Tax rate must be explicitly supplied in the interval (0, 1].");
    if(!nonBlank(x.policyId)) throw new FiscalError("MISSING_POLICY_ID","Tax calculation requires a policyId.");
    if(!["owner_approved","experimental"].includes(x.approvalStatus)) throw new FiscalError("INVALID_APPROVAL_STATUS","Tax policy must be owner_approved or experimental.");
    if(x.approvalStatus==="owner_approved"&&!nonBlank(x.decisionId)) throw new FiscalError("MISSING_DECISION_ID","Owner-approved tax requires decisionId.");
    const taxAmount=Math.round(x.baseAmount*x.rate);
    if(!integerPositive(taxAmount)) throw new FiscalError("TAX_ROUNDS_TO_ZERO","Calculated tax must be at least one minor currency unit.");
    const approvalResolution=defaultApprovalResolver?defaultApprovalResolver.resolveDecision({decisionId:x.decisionId,scope:{parameterId:"tax_rate",policyId:x.policyId,baseAmount:x.baseAmount,rate:x.rate},asOf:x.effectiveDate}):{eligible:false,status:"blocked",code:"approval_resolver_unavailable"};
    return Object.freeze({
      baseAmount:x.baseAmount,rate:x.rate,taxAmount,policyId:x.policyId,
      approvalStatus:x.approvalStatus,decisionId:x.decisionId||null,
      approvalResolution,runtimeEligible:x.approvalStatus==="owner_approved"&&approvalResolution.eligible===true
    });
  }

  class GovernmentFiscalLedger{
    constructor(options={}){
      const accounts=options.accounts||defaultGovernmentAccounts();
      this.ledger=new AccountingLedger({currency:options.currency||"COIN",accounts});
      this.approvalResolver=options.approvalResolver||defaultApprovalResolver;
      this.evidenceRegistry=options.evidenceRegistry||null;
      this.transactionEvidenceRegistry=options.transactionEvidenceRegistry||null;
      this.events=[];
      this.eventMap=new Map();
      this.taxAssessments=new Map();
      this.taxCollectedByAssessment=new Map();
      this.taxRefundedByAssessment=new Map();
      this.closedPeriods=new Set();
      if(options.openingTreasury!=null&&options.openingTreasury!==0){
        if(!integerPositive(options.openingTreasury)) throw new FiscalError("INVALID_OPENING_TREASURY","Opening treasury must be a positive integer.");
        this.postEvent({
          eventId:String(options.openingEventId||"government-opening-001"),
          eventType:"opening_treasury",
          period:options.openingPeriod,
          date:options.openingDate,
          amount:options.openingTreasury,
          policyId:options.openingPolicyId||"government-opening-balance",
          sourceRecordId:options.openingSourceRecordId,
          approvalStatus:options.openingApprovalStatus,
          decisionId:options.openingDecisionId,
          description:"Opening government treasury"
        });
      }
    }

    postEvent(event){
      const x=event||{};
      const eventId=String(x.eventId||"").trim();
      const eventType=String(x.eventType||"");
      if(!eventId) throw new FiscalError("MISSING_EVENT_ID","Fiscal event requires a stable eventId.");
      if(!Object.prototype.hasOwnProperty.call(POSTINGS,eventType)) throw new FiscalError("UNSUPPORTED_EVENT_TYPE","Unsupported fiscal event type: "+eventType);
      const period=String(x.period||"").trim(),date=String(x.date||"").trim();
      if(!period||!date) throw new FiscalError("MISSING_PERIOD_DATE","Fiscal event requires period and date.");
      if(!nonBlank(x.policyId)) throw new FiscalError("MISSING_POLICY_ID","Fiscal event requires policyId.");
      if(!nonBlank(x.sourceRecordId)) throw new FiscalError("MISSING_SOURCE_RECORD","Fiscal event requires sourceRecordId.");
      if(!["owner_approved","experimental"].includes(x.approvalStatus)) throw new FiscalError("INVALID_APPROVAL_STATUS","Fiscal event must be owner_approved or experimental.");
      if(x.approvalStatus==="owner_approved"&&!nonBlank(x.decisionId)) throw new FiscalError("MISSING_DECISION_ID","Owner-approved fiscal event requires decisionId.");

      let amount=x.amount;
      if(eventType==="tax_assessed"){
        if(!integerPositive(x.baseAmount)) throw new FiscalError("INVALID_TAX_BASE","Tax assessment requires a positive integer baseAmount.");
        if(typeof x.rate!=="number"||!Number.isFinite(x.rate)||x.rate<=0||x.rate>1) throw new FiscalError("INVALID_TAX_RATE","Tax assessment requires an explicit rate in (0, 1].");
        const expected=Math.round(x.baseAmount*x.rate);
        if(!integerPositive(expected)|| (amount!=null&&amount!==expected)) throw new FiscalError("TAX_AMOUNT_MISMATCH","Tax amount must equal rounded baseAmount × rate.");
        amount=expected;
      }
      if(!integerPositive(amount)) throw new FiscalError("INVALID_AMOUNT","Fiscal amount must be a positive integer in the ledger currency.");
      const approvalResolution=this.approvalResolver?this.approvalResolver.resolveDecision({decisionId:x.decisionId,scope:{eventType,policyId:x.policyId,period,currency:this.ledger.currency,amount},asOf:x.date}):{eligible:false,status:"blocked",code:"approval_resolver_unavailable"};
      const evidenceResolution=this.approvalResolver?this.approvalResolver.resolveEvidence({registry:this.evidenceRegistry,sourceRecordId:x.sourceRecordId,claimId:x.claimId}):{eligible:false,status:"blocked",code:"approval_resolver_unavailable"};
      const transactionEvidenceResolution=this.approvalResolver?this.approvalResolver.resolveTransactionEvidence({registry:this.transactionEvidenceRegistry,eventType,eventId,sourceRecordId:x.sourceRecordId,documentIds:x.transactionDocumentIds}):{eligible:false,status:"blocked",code:"approval_resolver_unavailable"};

      const fingerprint=JSON.stringify({
        eventType,period,date,amount,policyId:x.policyId,sourceRecordId:x.sourceRecordId,
        approvalStatus:x.approvalStatus,decisionId:x.decisionId||null,claimId:x.claimId||null,transactionDocumentIds:x.transactionDocumentIds||[],
        relatedEventId:x.relatedEventId||null,baseAmount:x.baseAmount||null,rate:x.rate||null
      });
      const prior=this.eventMap.get(eventId);
      if(prior){
        if(prior.fingerprint!==fingerprint) throw new FiscalError("IDEMPOTENCY_CONFLICT","Fiscal eventId was reused with different event data.");
        return clone(prior.record);
      }

      if(CASH_OUT.has(eventType)&&amount>this.ledger.accountBalance("1000")){
        throw new FiscalError("INSUFFICIENT_TREASURY","Government cash balance is insufficient for "+eventType+".");
      }
      if(eventType==="tax_collected"){
        const related=String(x.relatedEventId||"");
        const outstanding=this.taxAssessments.get(related)||0;
        if(!related||!this.taxAssessments.has(related)||amount>outstanding) throw new FiscalError("TAX_RECEIVABLE_EXCEEDED","Tax collection exceeds or lacks a related tax assessment.");
      }
      if(eventType==="tax_refunded"){
        const related=String(x.relatedEventId||"");
        const collected=this.taxCollectedByAssessment.get(related)||0;
        const refunded=this.taxRefundedByAssessment.get(related)||0;
        if(!related||!this.taxAssessments.has(related)||amount>collected-refunded) throw new FiscalError("TAX_REFUND_EXCEEDS_COLLECTED","Tax refund exceeds or lacks collected tax for the related assessment.");
      }
      if(eventType==="debt_principal_repaid"&&amount>this.ledger.accountBalance("2100")){
        throw new FiscalError("DEBT_REPAYMENT_EXCEEDED","Principal repayment exceeds outstanding government debt.");
      }
      if(eventType==="interest_settled"&&amount>this.ledger.accountBalance("2300")){
        throw new FiscalError("INTEREST_PAYABLE_EXCEEDED","Interest settlement exceeds accrued interest payable.");
      }
      if(eventType==="inventory_loss"&&amount>this.ledger.accountBalance("1230")){
        throw new FiscalError("RESERVE_LOSS_EXCEEDED","Inventory loss exceeds government reserve inventory.");
      }

      const lines=POSTINGS[eventType].map(([accountCode,side])=>({
        accountCode,[side]:amount,memo:eventType+" | policy:"+x.policyId+" | source:"+x.sourceRecordId
      }));
      const journal=this.ledger.post({
        id:eventId,idempotencyKey:eventId,period,date,
        description:String(x.description||eventType),
        entityId:"government",source:eventType,sourceTransactionId:x.sourceRecordId,
        lines
      });
      const record={
        eventId,eventType,period,date,amount,currency:this.ledger.currency,
        policyId:String(x.policyId),sourceRecordId:String(x.sourceRecordId),
        approvalStatus:x.approvalStatus,decisionId:x.decisionId||null,claimId:x.claimId||null,transactionDocumentIds:Array.isArray(x.transactionDocumentIds)?x.transactionDocumentIds.slice():[],
        relatedEventId:x.relatedEventId||null,baseAmount:x.baseAmount||null,rate:x.rate||null,
        approvalResolution,evidenceResolution,transactionEvidenceResolution,
        runtimeEligible:x.approvalStatus==="owner_approved"&&approvalResolution.eligible===true&&evidenceResolution.eligible===true&&transactionEvidenceResolution.eligible===true,journalId:journal.id,
        status:"posted"
      };
      this.events.push(record);
      this.eventMap.set(eventId,{fingerprint,record});
      if(eventType==="tax_assessed") this.taxAssessments.set(eventId,amount);
      if(eventType==="tax_collected"){
        const related=String(x.relatedEventId);
        this.taxAssessments.set(related,(this.taxAssessments.get(related)||0)-amount);
        this.taxCollectedByAssessment.set(related,(this.taxCollectedByAssessment.get(related)||0)+amount);
      }
      if(eventType==="tax_refunded"){
        const related=String(x.relatedEventId);
        this.taxRefundedByAssessment.set(related,(this.taxRefundedByAssessment.get(related)||0)+amount);
      }
      return clone(record);
    }

    assessTax(input){
      const calculated=calculateTax(input);
      return this.postEvent(Object.assign({},input,{
        eventType:"tax_assessed",amount:calculated.taxAmount,
        baseAmount:calculated.baseAmount,rate:calculated.rate
      }));
    }

    collectTax(input){
      return this.postEvent(Object.assign({},input,{eventType:"tax_collected"}));
    }

    refundTax(input){
      return this.postEvent(Object.assign({},input,{eventType:"tax_refunded"}));
    }

    closePeriod(period){
      const value=String(period||"").trim();
      if(!value) throw new FiscalError("INVALID_PERIOD","Accounting period is required.");
      const result=this.ledger.closePeriod(value);
      this.closedPeriods.add(value);
      return result;
    }

    listEvents(){return clone(this.events);}

    serialize(){
      return {
        schemaVersion:1,
        currency:this.ledger.currency,
        events:this.listEvents(),
        closedPeriods:Array.from(this.closedPeriods).sort()
      };
    }

    static restore(state){
      const x=state||{};
      if(x.schemaVersion!==1||!Array.isArray(x.events)||!Array.isArray(x.closedPeriods)){
        throw new FiscalError("INVALID_SERIALIZED_STATE","Fiscal ledger state must use schemaVersion 1 with events and closedPeriods arrays.");
      }
      const ledger=new GovernmentFiscalLedger({currency:String(x.currency||"COIN")});
      x.events.forEach(event=>{
        if(!event||typeof event!=="object") throw new FiscalError("INVALID_SERIALIZED_EVENT","Serialized fiscal event must be an object.");
        ledger.postEvent(event);
      });
      x.closedPeriods.forEach(period=>ledger.closePeriod(period));
      return ledger;
    }

    snapshot(){
      const balanceSheet=this.ledger.balanceSheet();
      const incomeStatement=this.ledger.incomeStatement();
      return {
        currency:this.ledger.currency,
        treasury:this.ledger.accountBalance("1000"),
        taxReceivable:this.ledger.accountBalance("1110"),
        foodReserveInventory:this.ledger.accountBalance("1230"),
        importedInventory:this.ledger.accountBalance("1240"),
        infrastructureAssets:this.ledger.accountBalance("1510"),
        governmentDebt:this.ledger.accountBalance("2100"),
        interestPayable:this.ledger.accountBalance("2300"),
        taxRevenue:this.ledger.accountBalance("4020"),
        taxRefunds:this.ledger.accountBalance("4050"),
        tariffRevenue:this.ledger.accountBalance("4030"),
        nonTaxRevenue:this.ledger.accountBalance("4040"),
        subsidyExpense:this.ledger.accountBalance("5100"),
        transferExpense:this.ledger.accountBalance("5200"),
        inventoryLossExpense:this.ledger.accountBalance("5300"),
        infrastructureExpense:this.ledger.accountBalance("5400"),
        interestExpense:this.ledger.accountBalance("7000"),
        incomeStatement,balanceSheet,
        audit:this.ledger.audit(),
        eventCount:this.events.length,
        experimentalEventCount:this.events.filter(item=>item.approvalStatus==="experimental").length
      };
    }
  }

  const api=Object.freeze({
    version:"1.0.0",FiscalError,GovernmentFiscalLedger,
    calculateTax,defaultGovernmentAccounts,
    eventTypes:Object.freeze(Object.keys(POSTINGS))
  });
  root.AgroGovernmentFiscal=api;
  if(typeof module!=="undefined"&&module.exports) module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
