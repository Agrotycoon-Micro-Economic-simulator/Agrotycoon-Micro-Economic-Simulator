/* Read-only reconciliation of verified government transaction-document content.
 * This module never posts journals, mutates inventory, or authorizes runtime use.
 */
(function(root){
  "use strict";
  const registryApi=root.AgroGovernmentTransactionDocumentRegistry||(typeof module!=="undefined"&&module.exports?require("./government_transaction_document_registry.js"):null);
  const nonBlank=v=>typeof v==="string"&&v.trim().length>0;
  const finiteNonNegative=v=>typeof v==="number"&&Number.isFinite(v)&&v>=0;
  const REQUIRED={
    procurement:["purchase_order","invoice","goods_receipt","payment"],
    import:["purchase_order","commercial_invoice","customs_declaration","customs_assessment","goods_receipt","payment"]
  };
  function reconcileTransactionDocuments(request={}){
    const errors=[],warnings=[];
    const registry=request.registry,event=request.event;
    if(!registryApi||!registryApi.validateRegistry)return Object.freeze({status:"blocked_registry_validator_unavailable",activationReady:false,errors:["registry_validator_unavailable"]});
    const registryCheck=registryApi.validateRegistry(registry);
    if(!registryCheck.valid)return Object.freeze({status:"blocked_invalid_registry",activationReady:false,errors:registryCheck.errors.slice()});
    if(!event||typeof event!=="object"||Array.isArray(event))return Object.freeze({status:"blocked_event_missing",activationReady:false,errors:["event_required"]});
    const kind=event.eventType==="procurement"||event.eventType==="procurement_paid"?"procurement":
      event.eventType==="import"||event.eventType==="import_paid"?"import":null;
    if(!kind)return Object.freeze({status:"blocked_unsupported_event_type",activationReady:false,errors:["unsupported_event_type"]});
    if(!nonBlank(event.eventId)||!nonBlank(event.sourceRecordId))errors.push("event_identity_and_source_required");
    const ids=Array.isArray(event.transactionDocumentIds)?event.transactionDocumentIds:[];
    if(!ids.length||ids.some(id=>!nonBlank(id))||new Set(ids).size!==ids.length)errors.push("document_ids_missing_or_duplicate");
    const docs=ids.map(id=>registry.documents.find(doc=>doc&&doc.documentId===id));
    if(docs.some(doc=>!doc))errors.push("document_reference_not_found");
    const matched=docs.filter(Boolean);
    matched.forEach(doc=>{
      if(doc.status!=="verified")errors.push("document_not_verified:"+doc.documentId);
      if(doc.eventId!==event.eventId||doc.eventType!==event.eventType||doc.sourceRecordId!==event.sourceRecordId)errors.push("document_event_or_source_mismatch:"+doc.documentId);
      if(!doc.transactionData)errors.push("document_transaction_data_missing:"+doc.documentId);
    });
    const required=REQUIRED[kind],types=new Set(matched.map(doc=>doc.documentType));
    required.filter(type=>!types.has(type)).forEach(type=>errors.push("required_document_type_missing:"+type));
    const dataDocs=matched.filter(doc=>doc.transactionData);
    dataDocs.forEach(doc=>{if(doc.transactionData.reversalOfDocumentId)errors.push("reversal_document_requires_separate_reversal_reconciliation:"+doc.documentId);});
    const documentById=new Map(matched.map(doc=>[doc.documentId,doc]));
    const requireLink=(doc,targetIds,code)=>{const refs=doc.transactionData&&doc.transactionData.relatedDocumentIds||[];if(!refs.some(id=>targetIds.has(id)))errors.push(code+":"+doc.documentId);if(refs.some(id=>!documentById.has(id)))errors.push("related_document_reference_not_in_event_set:"+doc.documentId);};
    const byType=type=>dataDocs.filter(doc=>doc.documentType===type);
    const lineTotals=(type)=>{
      const map=new Map();
      byType(type).forEach(doc=>(doc.transactionData.lineItems||[]).forEach(line=>{
        if(!line||!nonBlank(line.commodityId)||!finiteNonNegative(line.quantity)||line.quantity<=0||!nonBlank(line.quantityUnit))return;
        const key=line.commodityId+"|"+line.quantityUnit;
        map.set(key,(map.get(key)||0)+line.quantity);
      }));
      return map;
    };
    const moneyDocs=dataDocs.filter(doc=>["purchase_order","invoice","commercial_invoice","payment"].includes(doc.documentType));
    moneyDocs.forEach(doc=>{
      const d=doc.transactionData;
      if(!d.currency||! /^[A-Z]{3}$/.test(d.currency))errors.push("document_currency_missing_or_invalid:"+doc.documentId);
      if(!finiteNonNegative(d.totalAmount))errors.push("document_total_amount_missing_or_invalid:"+doc.documentId);
      if(["purchase_order","invoice","commercial_invoice"].includes(doc.documentType)){
        if(!Array.isArray(d.lineItems)||!d.lineItems.length)errors.push("document_line_items_missing:"+doc.documentId);
        if(!finiteNonNegative(d.subtotalAmount)||!finiteNonNegative(d.taxAmount))errors.push("document_subtotal_or_tax_missing:"+doc.documentId);
        else if(Math.abs(d.subtotalAmount+d.taxAmount-d.totalAmount)>Math.max(0.000001,Math.abs(d.totalAmount)*1e-9))errors.push("document_total_does_not_equal_subtotal_plus_tax:"+doc.documentId);
        const lineSum=(d.lineItems||[]).reduce((sum,line)=>sum+(finiteNonNegative(line.lineAmount)?line.lineAmount:0),0);
        if((d.lineItems||[]).some(line=>!finiteNonNegative(line.lineAmount))||Math.abs(lineSum-(d.subtotalAmount||0))>Math.max(0.000001,Math.abs(d.subtotalAmount||0)*1e-9))errors.push("document_line_sum_does_not_match_subtotal:"+doc.documentId);
      }
    });
    const receipts=lineTotals("goods_receipt"),orders=lineTotals("purchase_order"),invoices=lineTotals("invoice");
    lineTotals("commercial_invoice").forEach((quantity,key)=>invoices.set(key,(invoices.get(key)||0)+quantity));
    const quantityRows=[];
    const keys=new Set([...orders.keys(),...receipts.keys(),...invoices.keys()]);
    keys.forEach(key=>{
      const ordered=orders.get(key)||0,received=receipts.get(key)||0,invoiced=invoices.get(key)||0;
      if(received-ordered>0.000001)errors.push("received_quantity_exceeds_ordered:"+key);
      if(invoiced-received>0.000001)errors.push("invoiced_quantity_exceeds_received_or_receipt_pending:"+key);
      quantityRows.push({commodityAndUnit:key,orderedQuantity:ordered,receivedQuantity:received,invoicedQuantity:invoiced,receiptStatus:received===0?"not_received":received+0.000001<ordered?"partial_receipt":"fully_received"});
    });
    ["purchase_order","invoice","commercial_invoice","goods_receipt","customs_declaration"].forEach(type=>byType(type).forEach(doc=>{
      if(!Array.isArray(doc.transactionData.lineItems)||!doc.transactionData.lineItems.length)errors.push("document_line_items_missing:"+doc.documentId);
    }));
    const purchaseOrderIds=new Set(byType("purchase_order").map(doc=>doc.documentId));
    byType("goods_receipt").forEach(doc=>requireLink(doc,purchaseOrderIds,"goods_receipt_purchase_order_link_missing"));
    byType("invoice").concat(byType("commercial_invoice")).forEach(doc=>requireLink(doc,purchaseOrderIds,"invoice_purchase_order_link_missing"));
    if(kind==="import"){
      const commercialInvoiceIds=new Set(byType("commercial_invoice").map(doc=>doc.documentId));
      const declarationIds=new Set(byType("customs_declaration").map(doc=>doc.documentId));
      byType("customs_declaration").forEach(doc=>requireLink(doc,commercialInvoiceIds,"customs_declaration_invoice_link_missing"));
      byType("customs_assessment").forEach(doc=>requireLink(doc,declarationIds,"customs_assessment_declaration_link_missing"));
    }
    const invoicesMoney=byType("invoice").concat(byType("commercial_invoice"));
    const payments=byType("payment");
    const invoiceCurrencies=new Set(invoicesMoney.map(doc=>doc.transactionData.currency).filter(nonBlank));
    const orderCurrencies=new Set(byType("purchase_order").map(doc=>doc.transactionData.currency).filter(nonBlank));
    const paymentCurrencies=new Set(payments.map(doc=>doc.transactionData.currency).filter(nonBlank));
    const invoiceIds=new Set(invoicesMoney.map(doc=>doc.documentId));
    payments.forEach(doc=>requireLink(doc,invoiceIds,"payment_invoice_link_missing"));
    if(invoiceCurrencies.size>1)errors.push("multiple_invoice_currencies_require_separate_reconciliation");
    if(orderCurrencies.size>1||orderCurrencies.size&&invoiceCurrencies.size&&[...orderCurrencies][0]!==[...invoiceCurrencies][0])errors.push("purchase_order_invoice_currency_mismatch");
    if(paymentCurrencies.size>1)errors.push("multiple_payment_currencies_require_separate_reconciliation");
    if(invoiceCurrencies.size&&paymentCurrencies.size&&([...invoiceCurrencies][0]!==[...paymentCurrencies][0]))errors.push("payment_invoice_currency_mismatch");
    // Compare supplier identity and effective unit prices across PO and billing.
    // Missing identity/price evidence is surfaced as a warning, never inferred.
    const purchaseOrders=byType("purchase_order");
    invoicesMoney.forEach(invoice=>{
      const linkedOrderIds=(invoice.transactionData.relatedDocumentIds||[]).filter(id=>purchaseOrderIds.has(id));
      const linkedOrders=linkedOrderIds.map(id=>documentById.get(id)).filter(Boolean);
      if(linkedOrders.length>1){errors.push("invoice_multiple_purchase_orders_require_explicit_line_allocation:"+invoice.documentId);return;}
      if(!linkedOrders.length)return;
      linkedOrders.forEach(order=>{
        const orderParty=order.transactionData.counterpartyId;
        const invoiceParty=invoice.transactionData.counterpartyId;
        if(nonBlank(orderParty)&&nonBlank(invoiceParty)&&orderParty!==invoiceParty)errors.push("purchase_order_invoice_counterparty_mismatch:"+order.documentId+":"+invoice.documentId);
        else if(!nonBlank(orderParty)||!nonBlank(invoiceParty))warnings.push("counterparty_identity_unverified:"+order.documentId+":"+invoice.documentId);
      });
      const priceMap=docsFor=>{
        const map=new Map();
        docsFor.forEach(doc=>(doc.transactionData.lineItems||[]).forEach(line=>{
          if(!line||!nonBlank(line.commodityId)||!nonBlank(line.quantityUnit)||!finiteNonNegative(line.quantity)||line.quantity<=0||!finiteNonNegative(line.unitPrice))return;
          const key=line.commodityId+"|"+line.quantityUnit;
          const row=map.get(key)||{quantity:0,amount:0};
          row.quantity+=line.quantity;row.amount+=line.quantity*line.unitPrice;map.set(key,row);
        }));
        return map;
      };
      const invoicePrices=priceMap([invoice]);
      linkedOrders.forEach(order=>{
        const orderPrices=priceMap([order]);
        invoicePrices.forEach((invoiceRow,key)=>{
          const orderRow=orderPrices.get(key);
          if(!orderRow){errors.push("invoice_line_not_found_in_purchase_order:"+invoice.documentId+":"+key);return;}
          const orderUnitPrice=orderRow.amount/orderRow.quantity;
          const invoiceUnitPrice=invoiceRow.amount/invoiceRow.quantity;
          const tolerance=Math.max(0.000001,Math.abs(orderUnitPrice)*1e-9);
          if(Math.abs(orderUnitPrice-invoiceUnitPrice)>tolerance)errors.push("purchase_order_invoice_unit_price_mismatch:"+order.documentId+":"+invoice.documentId+":"+key);
        });
      });
    });
    const invoiceTotal=invoicesMoney.reduce((sum,doc)=>sum+(finiteNonNegative(doc.transactionData.totalAmount)?doc.transactionData.totalAmount:0),0);
    const paymentTotal=payments.reduce((sum,doc)=>sum+(finiteNonNegative(doc.transactionData.totalAmount)?doc.transactionData.totalAmount:0),0);
    // A payment linked to multiple invoices needs explicit allocation amounts.
    payments.forEach(payment=>{
      const linked=(payment.transactionData.relatedDocumentIds||[]).filter(id=>invoiceIds.has(id));
      if(linked.length>1)errors.push("payment_multi_invoice_allocation_requires_explicit_model:"+payment.documentId);
    });
    invoicesMoney.forEach(invoice=>{
      const allocated=payments.filter(payment=>(payment.transactionData.relatedDocumentIds||[]).includes(invoice.documentId))
        .reduce((sum,payment)=>sum+(finiteNonNegative(payment.transactionData.totalAmount)?payment.transactionData.totalAmount:0),0);
      const invoiceAmount=invoice.transactionData.totalAmount;
      if(finiteNonNegative(invoiceAmount)&&allocated-invoiceAmount>Math.max(0.000001,Math.abs(invoiceAmount)*1e-9))
        errors.push("payment_allocation_exceeds_invoice:"+invoice.documentId);
    });
    if(paymentTotal-invoiceTotal>Math.max(0.000001,Math.abs(invoiceTotal)*1e-9))errors.push("payment_total_exceeds_invoice_total");
    const eventUnitVerified=event.quantityUnitStatus==="verified_physical_unit"&&nonBlank(event.quantityUnit)&&event.quantityUnit!=="legacy_monthly_demand_index";
    const eventCurrencyVerified=event.cashCurrencyStatus==="verified_currency_code"&&nonBlank(event.cashCurrency)&&/^[A-Z]{3}$/.test(event.cashCurrency);
    if(!eventUnitVerified)warnings.push("event_quantity_unit_not_verified_cannot_match_physical_document_quantities");
    else{
      const eventKey=event.commodityId+"|"+event.quantityUnit;
      const received=receipts.get(eventKey);
      if(received===undefined||Math.abs(received-event.quantity)>Math.max(0.000001,Math.abs(event.quantity)*1e-9))errors.push("event_quantity_does_not_match_verified_goods_receipt");
    }
    if(!eventCurrencyVerified)warnings.push("event_cash_currency_not_verified_cannot_match_payment_amount");
    else{
      if(paymentCurrencies.size!==1||![...paymentCurrencies].includes(event.cashCurrency))errors.push("event_payment_currency_mismatch");
      if(!finiteNonNegative(event.cashAmount)||Math.abs(paymentTotal-event.cashAmount)>Math.max(0.000001,Math.abs(event.cashAmount)*1e-9))errors.push("event_cash_amount_does_not_match_payment_documents");
    }
    const paymentStatus=paymentTotal===0?"unpaid":paymentTotal+Math.max(0.000001,Math.abs(invoiceTotal)*1e-9)<invoiceTotal?"partially_paid":"fully_paid";
    const result={activationReady:false,errors:Object.freeze(errors),warnings:Object.freeze(warnings),documentCount:matched.length,quantityRows:Object.freeze(quantityRows),invoiceTotal,paymentTotal,paymentStatus,invoiceCurrency:invoiceCurrencies.size===1?[...invoiceCurrencies][0]:null};
    if(!errors.length&&warnings.length)return Object.freeze({status:"document_chain_consistent_event_basis_unverified",...result});
    if(!errors.length&&!warnings.length)return Object.freeze({status:"document_chain_reconciled_activation_still_requires_owner_and_fiscal_gates",...result});
    return Object.freeze({status:"blocked_document_reconciliation",...result});
  }
  const api=Object.freeze({version:"1.0.0",reconcileTransactionDocuments});
  root.AgroGovernmentTransactionReconciliation=api;
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);
