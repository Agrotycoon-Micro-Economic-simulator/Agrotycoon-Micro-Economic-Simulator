/* Runtime bridge for researched market-stage observations and production input-cost references.
 * Source observations calibrate/explain the market; they never silently overwrite endogenous
 * prices, owner-locked prices, physical inventory, HPP, or accounting.
 */
(function(root){
  "use strict";
  const STAGES=["producer","middleman","processorPurchase","wholesale","distributionMarket","factory","direct","retailConsumer"];
  const SOURCE_STATUSES=new Set(["official_observation","official_historical_observation","official_reference","owner_verified_field_price","game_parameter","derived_regional_fallback","missing"]);
  const clone=value=>value==null?value:JSON.parse(JSON.stringify(value));
  const finitePrice=value=>typeof value==="number"&&Number.isFinite(value)&&value>0;
  const normalizeGeo=value=>String(value||"").trim().toLowerCase().replace(/\s+/g," ");
  function normalizeObservation(row,stage,commodityId){
    if(!row||typeof row!=="object")return null;
    const value=row.value==null?null:Number(row.value);
    const status=String(row.type||row.status||"missing");
    if(!SOURCE_STATUSES.has(status))return null;
    const missing=status==="missing"||row.value==null;
    if(!missing&&!finitePrice(value))return null;
    const observation={
      commodityId,stage,value:missing?null:value,unit:row.unit||null,
      period:row.period||null,geography:row.geography||row.geographicScope||null,
      geographyLevel:row.geographyLevel||null,source:row.source||row.sourceLabel||null,
      sourceUrl:row.sourceUrl||null,sourceId:row.sourceId||null,evidenceStatus:status,frequency:row.frequency||null,
      qualityStatus:row.qualityStatus||null,note:row.note||null,
      referenceProvince:row.referenceProvince||null,derivation:row.derivation||null,
      markupAppliedPct:row.markupAppliedPct==null?null:Number(row.markupAppliedPct),
      markupCapPct:row.markupCapPct==null?null:Number(row.markupCapPct),
      productForm:row.productForm||null,quoteType:row.quoteType||null,moistureContentPct:row.moistureContentPct==null?null:Number(row.moistureContentPct),
      volumeTon:row.volumeTon==null?null:Number(row.volumeTon)
    };
    const units=root.AgroCommodityUnits;
    if(!missing&&stage==="producer"&&units&&typeof units.normalizeProducerQuoteToKg==="function"&&observation.unit){
      const match=String(observation.unit).match(/^Rp\/(.+)$/i);
      if(match){
        const normalized=units.normalizeProducerQuoteToKg(commodityId,value);
        if(normalized.ok&&String(match[1]).trim().toLowerCase()===String(normalized.inputUnit).trim().toLowerCase()){
          observation.normalizedPricePerKg=normalized.pricePerKg;
          observation.normalizedUnit="Rp/kg";
          observation.normalizationStatus="exact_source_transaction_unit_conversion";
          if(!observation.productForm)observation.productForm=normalized.productForm;
        }
      }
    }
    return Object.freeze(observation);
  }
  function sourceDetails(data,key){
    const source=data&&data.sources&&data.sources[key];
    return source&&typeof source==="object"?source:{};
  }
  function collect(){
    const observations=[],external=[],inputCosts=[],transportCosts=[],farthestTolls=[];
    const catalog=root.MARKET_ENGINE&&Array.isArray(root.MARKET_ENGINE.catalog)?root.MARKET_ENGINE.catalog:[];
    const catalogIds=new Set(catalog.map(item=>String(item.id)));
    const add=(row,stage,id,target)=>{
      const observation=normalizeObservation(row,stage,String(id||""));
      if(!observation)return;
      (target||observations).push(observation);
    };
    const chain=root.MARKET_CHAIN_DATA||{};
    (Array.isArray(chain.rows)?chain.rows:[]).forEach(row=>{
      if(!row||!row.id)return;
      STAGES.forEach(stage=>{
        const value=row[stage];
        if(value&&typeof value==="object")add(value,stage,row.id);
      });
    });
    (Array.isArray(chain.officialSnapshots)?chain.officialSnapshots:[]).forEach(row=>{
      if(!row||!row.commodityId||!row.stage)return;
      add({value:row.value,unit:row.unit,period:row.period,geography:row.geography,geographyLevel:row.geographyLevel,geographicScope:row.geographicScope,
        frequency:row.frequency,productForm:row.productForm,qualityStatus:row.qualityStatus,sourceId:row.sourceId,
        source:row.source,sourceUrl:row.sourceUrl,type:row.status,note:row.note},row.stage,row.commodityId);
    });

    const data=root.REAL_ECONOMIC_DATA||{};
    (Array.isArray(data.foodPrices)?data.foodPrices:[]).forEach(row=>{
      if(!row||!row.commodity||!row.level)return;
      const stage=row.level==="peternak"?"producer":row.level==="konsumen nasional"?"retailConsumer":null;
      if(!stage)return;
      const src=sourceDetails(data,row.source);
      const target=catalogIds.has(String(row.commodity))?observations:external;
      add({value:row.rpKg,unit:"Rp/kg",period:row.period,geography:"Indonesia",geographyLevel:"national",
        source:(src.publisher||row.source)+" — "+(src.title||"official food-price reference"),
        sourceUrl:src.url||null,type:"official_historical_observation",
        qualityStatus:"official_period_observation_not_live",note:"Original commodity identifier: "+row.commodity+"; original market level: "+row.level},stage,row.commodity,target);
    });

    (Array.isArray(data.coconutPrices)?data.coconutPrices:[]).forEach(row=>{
      if(!row||!row.commodity||!row.marketStage)return;
      const stage=row.marketStage==="producer"?"producer":row.marketStage==="consumer"?"retailConsumer":null;
      if(!stage)return;
      const src=sourceDetails(data,row.source);
      const target=catalogIds.has(String(row.commodity))?observations:external;
      add({value:row.value,unit:row.unit,period:String(row.period),geography:row.geographyName||"Indonesia",
        geographyLevel:row.geographyLevel||"national",source:(src.publisher||row.source)+" — "+(src.title||"coconut outlook"),
        sourceUrl:src.url||null,type:"official_historical_observation",frequency:row.frequency,
        qualityStatus:row.qualityStatus,note:"Original source commodity identifier retained: "+row.commodity},stage,row.commodity,target);
    });

    const aquaculturePrices=data.aquacultureProducerPrices2024;
    if(aquaculturePrices&&Array.isArray(aquaculturePrices.observations)){
      const monthKeys=["01","02","03","04","05","06","07","08","09","10","11","12"];
      Object.entries(aquaculturePrices.monthlyNational||{}).forEach(([commodityId,values])=>{
        if(!catalogIds.has(String(commodityId))||!Array.isArray(values))return;
        values.forEach((value,index)=>{
          if(!finitePrice(value))return;
          add({value,unit:"Rp/kg",period:String(aquaculturePrices.referenceYear)+"-"+monthKeys[index],
            geography:"Indonesia",geographyLevel:"national",
            source:(aquaculturePrices.source.publisher||"Badan Pusat Statistik")+" — "+(aquaculturePrices.source.title||"producer price statistics"),
            sourceUrl:aquaculturePrices.source.url||null,type:"official_historical_observation",
            frequency:"monthly",qualityStatus:"official_bps_monthly_national_price",
            note:"BPS monthly national average aquaculture producer price; historical reference only, not retail price."},
            "producer",commodityId);
        });
      });
      aquaculturePrices.observations.forEach(row=>{
        if(!row||!catalogIds.has(String(row.commodityId))||!finitePrice(row.nationalAverageRpKg))return;
        add({value:row.nationalAverageRpKg,unit:"Rp/kg",period:String(aquaculturePrices.referenceYear),
          geography:"Indonesia",geographyLevel:"national",
          source:(aquaculturePrices.source.publisher||"Badan Pusat Statistik")+" — "+(aquaculturePrices.source.title||"producer price statistics"),
          sourceUrl:aquaculturePrices.source.url||null,type:"official_historical_observation",
          qualityStatus:"official_bps_annual_average",
          note:"BPS aquaculture-group producer price, national annual average. Monthly series available only where explicitly transcribed; not a retail or live-stock quote."},
          "producer",row.commodityId);
      });
    }

    const horticulturePrices=data.horticultureProducerPrices2024;
    if(horticulturePrices&&Array.isArray(horticulturePrices.observations)){
      horticulturePrices.observations.forEach(row=>{
        if(!row||!catalogIds.has(String(row.commodityId))||!finitePrice(row.value))return;
        add({value:row.value,unit:row.unit,period:String(horticulturePrices.referenceYear),
          geography:"Indonesia",geographyLevel:"national",
          source:(horticulturePrices.source.publisher||"Badan Pusat Statistik")+" — "+(horticulturePrices.source.title||"producer price statistics"),
          sourceUrl:horticulturePrices.source.url||null,type:"official_historical_observation",
          frequency:"annual_average",qualityStatus:"official_bps_producer_price_annual_average",
          note:"BPS national annual-average producer price; preserve original table unit. Do not convert per-10-fruit or per-100-kg quotes without a validated physical denominator."},
          "producer",row.commodityId);
      });
    }

    const kramatPrices=data.kramatJatiWholesalePrices2024;
    if(kramatPrices&&Array.isArray(kramatPrices.observations)){
      kramatPrices.observations.forEach(row=>{
        if(!row||!catalogIds.has(String(row.commodityId))||!Array.isArray(row.monthlyValues))return;
        row.monthlyValues.forEach((value,index)=>{
          if(!finitePrice(value))return;
          add({value,unit:kramatPrices.unit,period:kramatPrices.months[index],
            geography:kramatPrices.geography,geographyLevel:"wholesale_market",
            source:kramatPrices.source.publisher+" — "+kramatPrices.source.title,
            sourceUrl:kramatPrices.source.url,type:"official_historical_observation",
            frequency:"monthly_average",qualityStatus:"official_central_market_monthly_average",
            productForm:row.productForm,
            note:"Kramat Jati wholesale market monthly average; not farmgate or national producer price."},
            "wholesale",row.commodityId);
        });
      });
    }
    const ponorogoPrices=data.localProducerPricesPonorogo2024;
    if(ponorogoPrices&&Array.isArray(ponorogoPrices.observations)){
      ponorogoPrices.observations.forEach(row=>{
        if(!row||!catalogIds.has(String(row.commodityId))||!finitePrice(row.value))return;
        add({value:row.value,unit:ponorogoPrices.unit,period:String(ponorogoPrices.referenceYear),
          geography:ponorogoPrices.geography,geographyLevel:"kabupaten",
          source:ponorogoPrices.source.publisher+" — "+ponorogoPrices.source.title,
          sourceUrl:ponorogoPrices.source.url,type:"official_historical_observation",
          frequency:"annual_average",qualityStatus:"official_local_district_annual_average_producer_price",
          productForm:row.productForm,
          note:"Ponorogo district producer price; local annual average, not national price."},
          "producer",row.commodityId);
      });
    }
    const dairyPrices=data.dairyMilkProducerPrices2025;
    if(dairyPrices&&Array.isArray(dairyPrices.observations)){
      dairyPrices.observations.forEach(row=>{
        if(!row||!finitePrice(row.value))return;
        add({value:row.value,unit:dairyPrices.unit,period:String(dairyPrices.referenceYear),
          geography:row.cooperative+", Indonesia",geographyLevel:"cooperative",
          source:dairyPrices.source.publisher+" — "+dairyPrices.source.title,
          sourceUrl:dairyPrices.source.url,type:"official_historical_observation",
          frequency:"cooperative_observation",qualityStatus:"official_ministry_cooperative_milk_purchase_price",
          note:"Raw milk purchase price paid to farmers by named cooperative; not retail milk price."},
          "producer","sapi_perah");
      });
      if(finitePrice(dairyPrices.reportedAnnualAverageRpLitre))add({
        value:dairyPrices.reportedAnnualAverageRpLitre,unit:"Rp/litre",
        period:String(dairyPrices.referenceYear),geography:"Indonesia; 16 named milk cooperatives",
        geographyLevel:"multi_cooperative",
        source:dairyPrices.source.publisher+" — "+dairyPrices.source.title,
        sourceUrl:dairyPrices.source.url,type:"official_historical_observation",
        frequency:"reported_annual_average",qualityStatus:"official_ministry_cooperative_milk_purchase_price",
        note:"Source-reported annual average purchase price; not retail price."
      },"producer","sapi_perah");
    }

    const teaPrices=data.teaDomesticMarketPrices2020to2025;
    if(teaPrices&&Array.isArray(teaPrices.observations)){
      teaPrices.observations.forEach(row=>{
        if(!row||!finitePrice(row.value))return;
        add({value:row.value,unit:teaPrices.unit,period:String(row.year),
          geography:teaPrices.geography,geographyLevel:"national",
          source:teaPrices.source.publisher+" — "+teaPrices.source.title,
          sourceUrl:teaPrices.source.url,type:"official_historical_observation",
          frequency:"annual_average",qualityStatus:"official_ministry_domestic_market_annual_average",
          productForm:teaPrices.productForm,
          note:"Domestic market average for dried green tea; not farmgate green leaf price."},
          "wholesale","teh");
      });
    }
    const sheepPrices=data.simponiSheepProducerPrices2026;
    if(sheepPrices&&Array.isArray(sheepPrices.observations)){
      sheepPrices.observations.forEach(row=>{
        if(!row||!finitePrice(row.value))return;
        add({value:row.value,unit:sheepPrices.unit,period:row.date,
          geography:sheepPrices.geography,geographyLevel:"national_table_all_provinces",
          source:sheepPrices.source.publisher+" — "+sheepPrices.source.title,
          sourceUrl:sheepPrices.source.url,type:"official_historical_observation",
          frequency:"daily",qualityStatus:"official_current_daily_producer_price",
          note:"Live sheep producer price per kg body weight (kgBH); not carcass or meat price."},
          "producer","domba");
      });
    }
    const mushroomPrices=data.oysterMushroomProducerPriceCases;
    if(mushroomPrices&&Array.isArray(mushroomPrices.observations)){
      mushroomPrices.observations.forEach(row=>{
        if(!row||!finitePrice(row.value))return;
        const source=mushroomPrices.sources&&mushroomPrices.sources[row.sourceKey];
        add({value:row.value,unit:mushroomPrices.unit,period:row.date,
          geography:row.geography,geographyLevel:"local_farm_case",
          source:(source&&source.publisher||"Source publisher")+" — "+(source&&source.title||row.sourceKey),
          sourceUrl:source&&source.url||null,type:"official_historical_observation",
          frequency:"case_observation",qualityStatus:"local_farm_price_case",
          productForm:row.productForm,quoteType:row.quoteType,
          note:"Named local oyster mushroom farm price case; not national average or national price band."},
          "producer","jamur_tiram");
      });
    }
    const strawberryPrices=data.strawberryProducerPrice2025;
    if(strawberryPrices&&Array.isArray(strawberryPrices.observations)){
      strawberryPrices.observations.forEach(row=>{
        if(!row||!finitePrice(row.priceRpKg))return;
        add({value:row.priceRpKg,unit:strawberryPrices.unit,period:String(strawberryPrices.referenceYear),
          geography:strawberryPrices.geography,geographyLevel:"local_farmer_case",
          source:strawberryPrices.source.publisher+" — "+strawberryPrices.source.title,
          sourceUrl:strawberryPrices.source.url,type:"official_historical_observation",
          frequency:"farmer_case",qualityStatus:"official_program_farmer_case",
          productForm:row.productForm,note:"Single supported farmer case; not national average."},
          "producer","stroberi");
      });
    }

    const cottonPrice=data.cottonProducerPriceCase2024;
    if(cottonPrice&&Array.isArray(cottonPrice.observations)){
      cottonPrice.observations.forEach(row=>{
        if(!row||!finitePrice(row.value))return;
        add({value:row.value,unit:cottonPrice.unit,period:String(cottonPrice.referenceYear),
          geography:cottonPrice.geography,geographyLevel:"local_farmer_case",
          source:cottonPrice.source.publisher+" — "+cottonPrice.source.title,
          sourceUrl:cottonPrice.source.url,type:"official_historical_observation",
          frequency:"farmer_case",qualityStatus:"local_farmer_and_district_agriculture_official_case",
          productForm:row.productForm,note:"Local cotton farmer price case, not national producer price."},
          "producer","kapas");
      });
    }
    const lemongrassPrices=data.culinaryLemongrassRetailPriceEvent2025;
    if(lemongrassPrices&&Array.isArray(lemongrassPrices.observations)){
      lemongrassPrices.observations.forEach(row=>{
        if(!row||!finitePrice(row.value))return;
        add({value:row.value,unit:lemongrassPrices.unit,period:lemongrassPrices.referenceDate,
          geography:lemongrassPrices.geography,geographyLevel:"local_retail_market",
          source:lemongrassPrices.source.publisher+" — "+lemongrassPrices.source.title,
          sourceUrl:lemongrassPrices.source.url,type:"official_historical_observation",
          frequency:"event_observation",qualityStatus:"local_retail_event_price_report",
          productForm:row.productForm,quoteType:row.quoteType,
          note:"Local retail price of culinary lemongrass during flood-related supply disruption; not producer or national baseline."},
          "retail","serai");
      });
    }
    const honeyPrices=data.honeyProducerPriceCase2025;
    if(honeyPrices&&Array.isArray(honeyPrices.observations)){
      honeyPrices.observations.forEach(row=>{
        if(!row||!finitePrice(row.value))return;
        add({value:row.value,unit:row.unit,period:honeyPrices.referenceDate,
          geography:honeyPrices.geography,geographyLevel:"local_producer_case",
          source:honeyPrices.source.publisher+" — "+honeyPrices.source.title,
          sourceUrl:honeyPrices.source.url,type:"official_historical_observation",
          frequency:"producer_case",qualityStatus:"verified_media_named_producer_case",
          productForm:row.productForm,note:"Named Aceh Besar beekeeping producer case; product forms and units remain separate, not national average."},
          "producer","madu");
      });
    }

    const regional=data.regionalConsumerPrices2025;
    if(regional&&regional.records&&Array.isArray(regional.columns)){
      Object.entries(regional.records).forEach(([province,values])=>{
        regional.columns.forEach((sourceId,index)=>{
          const commodityId=regional.catalogMapping&&regional.catalogMapping[sourceId]||sourceId;
          if(!catalogIds.has(String(commodityId)))return;
          const stage=sourceId==="jagung"?"producer":"retailConsumer";
          const note=sourceId==="jagung"?regional.stageNote:"Annual provincial consumer-price reference; not a current quote.";
          add({value:values[index],unit:"Rp/kg",period:"2025",geography:province,geographyLevel:"province",
            source:(regional.source&&regional.source.publisher||"Badan Pangan Nasional")+" — "+(regional.source&&regional.source.title||"regional consumer price reference"),
            sourceUrl:regional.source&&regional.source.url||null,type:"official_historical_observation",
            qualityStatus:regional.source&&regional.source.qualityStatus,note},stage,commodityId);
        });
      });
      (Array.isArray(regional.national)?regional.national:[]).forEach((value,index)=>{
        const sourceId=regional.columns[index],commodityId=regional.catalogMapping&&regional.catalogMapping[sourceId]||sourceId;
        if(!catalogIds.has(String(commodityId)))return;
        add({value,unit:"Rp/kg",period:"2025",geography:"Indonesia",geographyLevel:"national",
          source:(regional.source&&regional.source.publisher||"Badan Pangan Nasional")+" — "+(regional.source&&regional.source.title||"regional consumer price reference"),
          sourceUrl:regional.source&&regional.source.url||null,type:"official_historical_observation",
          qualityStatus:regional.source&&regional.source.qualityStatus,note:regional.stageNote},sourceId==="jagung"?"producer":"retailConsumer",commodityId);
      });
    }

    const cornProcurement=data.sijagungCornProcurement2026;
    if(cornProcurement&&cornProcurement.marketStage==="feedmill_procurement"&&
       cornProcurement.moistureContentPct===14&&cornProcurement.national&&
       finitePrice(cornProcurement.national.averagePriceRpKg)){
      const src=sourceDetails(data,"sijagung");
      const sourceName=(src.publisher||"Direktorat Pakan, Ditjen PKH Kementan")+" — "+(src.title||"SIJAGUNG 2.0 Data Pembelian");
      const sourceUrl=src.url||null;
      const period=String(cornProcurement.referencePeriod||"");
      const common={unit:"Rp/kg",period,source:sourceName,sourceUrl,
        type:"official_historical_observation",qualityStatus:"official_feedmill_procurement_report",
        note:"Jagung lokal KA 14% pada tahap pembelian pabrik pakan/feedmill; bukan harga produsen/farmgate, konsumen, atau pakan jadi."};
      add({...common,value:cornProcurement.national.averagePriceRpKg,geography:"Indonesia",
        geographyLevel:"national",productForm:cornProcurement.productForm,moistureContentPct:14},
        "processorPurchase","jagung");
      (Array.isArray(cornProcurement.regionGroups)?cornProcurement.regionGroups:[]).forEach(row=>{
        if(!row||!finitePrice(row.averagePriceRpKg)||!finitePrice(row.volumeTon))return;
        add({...common,value:row.averagePriceRpKg,geography:row.regionGroup,
          geographyLevel:"source_region_group",productForm:cornProcurement.productForm,
          moistureContentPct:14,volumeTon:row.volumeTon},
          "processorPurchase","jagung");
      });
    }

    (Array.isArray(regional&&regional.regionalFallbacks)?regional.regionalFallbacks:[]).forEach(row=>{
      if(!row||!row.commodity||!row.province||!finitePrice(Number(row.value)))return;
      const commodityId=regional.catalogMapping&&regional.catalogMapping[row.commodity]||row.commodity;
      if(!catalogIds.has(String(commodityId)))return;
      add({value:Number(row.value),unit:row.unit||"Rp/kg",period:row.period||"2025",
        geography:row.province,geographyLevel:"province",
        source:(regional.source&&regional.source.publisher||"Badan Pangan Nasional")+" — nearest-region fallback from "+row.referenceProvince,
        sourceUrl:regional.source&&regional.source.url||null,type:"derived_regional_fallback",
        qualityStatus:"derived_not_official_observation",note:row.note||"Derived nearest-region reference; not an official observation for this province.",
        referenceProvince:row.referenceProvince,derivation:"nearest_available_province_reference",
        markupAppliedPct:row.markupAppliedPct,markupCapPct:row.markupCapPct},row.commodity==="jagung"?"producer":"retailConsumer",commodityId);
    });

    const cattle=root.MARKET_PRICE_DATA||{};
    if(cattle.commodity==="Sapi hidup"&&cattle.marketLevel==="Produsen"&&Array.isArray(cattle.rows)){
      cattle.rows.forEach(row=>add({value:row.price,unit:cattle.unit,period:cattle.snapshotDate,
        geography:row.province,geographyLevel:"province",source:cattle.sourceName||"SIMPONI Ternak",
        sourceUrl:cattle.sourceUrl||null,type:"official_historical_observation",
        qualityStatus:cattle.freshness||"official_snapshot_not_live_api",
        note:"Sapi hidup tingkat produsen; harga snapshot bukan feed live. Perubahan sumber: "+String(row.changePct)+"%."},
        "producer","sapi_potong"));
    }

    (Array.isArray(data.tollSegments)?data.tollSegments:[]).forEach(row=>{
      if(!row||!row.road||!row.entry||!row.exit||row.sourceConflict===true)return;
      const bpjt=sourceDetails(data,row.sourceKey||"bpjt");
      const tariffs={classI:Number(row.golI),classIIandIII:Number(row.golII_III),classIVandV:Number(row.golIV_V)};
      if(Object.values(tariffs).some(value=>!Number.isFinite(value)||value<0))return;
      transportCosts.push(Object.freeze({
        road:String(row.road),entry:String(row.entry),exit:String(row.exit),
        tariffs,unit:"IDR/trip",decision:row.decision||null,
        source:bpjt.publisher||"BPJT Kementerian PU",sourceTitle:bpjt.title||null,sourceKey:row.sourceKey||"bpjt",
        sourceUrl:bpjt.url||null,accessed:bpjt.accessed||null,effectiveFrom:row.effectiveFrom||bpjt.effectiveFrom||null,
        evidenceStatus:"official_reference",
        runtimeUse:"reference_only_not_applied_to_logistics_cost"
      }));
    });

    const farthest=data.tollFarthestTariffs;
    if(farthest&&Array.isArray(farthest.records)){
      const src=sourceDetails(data,farthest.sourceKey||"jasaMarga2026");
      farthest.records.forEach(row=>{
        if(!row||!row.road)return;
        const classes=["classI","classII","classIII","classIV","classV"];
        if(classes.some(key=>!Number.isFinite(Number(row[key]))||Number(row[key])<0))return;
        farthestTolls.push(Object.freeze({
          road:String(row.road),classI:Number(row.classI),classII:Number(row.classII),
          classIII:Number(row.classIII),classIV:Number(row.classIV),classV:Number(row.classV),
          classVI:Number.isFinite(Number(row.classVI))?Number(row.classVI):null,
          decision:row.decision||null,source:src.publisher||null,sourceTitle:src.title||null,
          sourceUrl:src.url||null,referenceDate:farthest.referenceDate||null,
          evidenceStatus:"official_reference",scope:"farthest_toll_tariff_not_full_origin_destination_matrix"
        }));
      });
    }

    [["fertilizerSubsidyHET","fertilizer"],["feedPrices","feed"]].forEach(([key,category])=>{
      (Array.isArray(data[key])?data[key]:[]).forEach(row=>{
        const src=sourceDetails(data,row.source);
        const displayedValue=Number(row.rpKg);
        const explicitUnit=row.unit||(category==="fertilizer"?"Rp/kg":null);
        const unitVerified=explicitUnit==="Rp/kg"&&Number.isFinite(displayedValue)&&displayedValue>0;
        inputCosts.push(Object.freeze({
          category,item:row.name||row.feed||null,displayedValue,
          pricePerKg:unitVerified?displayedValue:null,
          unit:unitVerified?"Rp/kg":null,period:row.period||null,source:src.publisher||row.source||null,
          sourceTitle:src.title||null,sourceUrl:src.url||null,
          eligibility:row.eligibleOnly===true?"eligible_recipients_only":"not_specified",
          evidenceStatus:"official_historical_observation",
          runtimeUse:unitVerified?"reference_only_not_applied_to_hpp":"blocked_missing_explicit_unit"
        }));
      });
    });
    return {observations,external,inputCosts,transportCosts,farthestTolls};
  }
  function build(){
    const collected=collect(),observations=collected.observations,external=collected.external,inputCosts=collected.inputCosts,transportCosts=collected.transportCosts,farthestTolls=collected.farthestTolls;
    const byCommodity=Object.create(null),externalById=Object.create(null);
    observations.forEach(row=>(byCommodity[row.commodityId]||(byCommodity[row.commodityId]=[])).push(row));
    external.forEach(row=>(externalById[row.commodityId]||(externalById[row.commodityId]=[])).push(row));
    const sortRows=rows=>rows.sort((a,b)=>String(a.stage).localeCompare(String(b.stage))||String(a.period||"").localeCompare(String(b.period||""))||String(a.geography||"").localeCompare(String(b.geography||"")));
    Object.keys(byCommodity).forEach(id=>{sortRows(byCommodity[id]);Object.freeze(byCommodity[id]);});
    Object.keys(externalById).forEach(id=>{sortRows(externalById[id]);Object.freeze(externalById[id]);});
    const catalog=root.MARKET_ENGINE&&Array.isArray(root.MARKET_ENGINE.catalog)?root.MARKET_ENGINE.catalog:[];
    const mappedCount=observations.length;
    const summary={
      observationCount:observations.length,commodityCount:Object.keys(byCommodity).length,
      mappedObservationCount:mappedCount,mappedCommodityCount:Object.keys(byCommodity).length,
      externalObservationCount:external.length,externalCommodityCount:Object.keys(externalById).length,
      inputCostReferenceCount:inputCosts.length,transportCostReferenceCount:transportCosts.length,farthestTollTariffCount:farthestTolls.length,catalogCount:catalog.length,
      stageCounts:Object.fromEntries(STAGES.map(stage=>[stage,observations.filter(row=>row.stage===stage).length])),
      missingStageCount:observations.filter(row=>row.value===null).length,
      gameParameterCount:observations.filter(row=>row.evidenceStatus==="game_parameter").length,
      ownerVerifiedCount:observations.filter(row=>row.evidenceStatus==="owner_verified_field_price").length,
      officialObservationCount:observations.filter(row=>row.evidenceStatus==="official_observation").length,
      historicalObservationCount:observations.filter(row=>row.evidenceStatus==="official_historical_observation").length,
      regionalObservationCount:observations.filter(row=>row.geographyLevel==="province").length,
      derivedRegionalFallbackCount:observations.filter(row=>row.evidenceStatus==="derived_regional_fallback").length
    };
    catalog.forEach(item=>{
      const rows=byCommodity[item.id]||[];
      item.marketReference=Object.freeze({
        observations:rows,
        stages:Object.freeze(Object.fromEntries(STAGES.map(stage=>[stage,rows.filter(row=>row.stage===stage)]))),
        hasSourceObservation:rows.some(row=>row.evidenceStatus==="official_observation"||row.evidenceStatus==="official_historical_observation"||row.evidenceStatus==="official_reference"),
        referenceOnly:true
      });
    });
    return {observations:Object.freeze(observations),external:Object.freeze(external),byCommodity:Object.freeze(byCommodity),
      externalById:Object.freeze(externalById),inputCosts:Object.freeze(inputCosts),transportCosts:Object.freeze(transportCosts),farthestTolls:Object.freeze(farthestTolls),summary:Object.freeze(summary)};
  }
  let state=build();
  function refresh(){state=build();return clone(state.summary);}
  function getObservations(commodityId,stage,geography){
    let rows=commodityId?(state.byCommodity[String(commodityId)]||[]):state.observations;
    if(stage)rows=rows.filter(row=>row.stage===String(stage));
    if(geography)rows=rows.filter(row=>normalizeGeo(row.geography)===normalizeGeo(geography));
    return clone(rows);
  }
  function getRegionalObservations(commodityId,stage){
    return getObservations(commodityId,stage).filter(row=>row.geographyLevel==="province");
  }
  function getExternalObservations(commodityId,stage){
    let rows=commodityId?(state.externalById[String(commodityId)]||[]):state.external;
    if(stage)rows=rows.filter(row=>row.stage===String(stage));
    return clone(rows);
  }
  function getInputCostReferences(category){
    return clone(category?state.inputCosts.filter(row=>row.category===String(category)):state.inputCosts);
  }
  function getTransportCostReferences(filters){
    const f=filters||{};
    return clone(state.transportCosts.filter(row=>(!f.road||row.road===String(f.road))&&(!f.entry||row.entry===String(f.entry))&&(!f.exit||row.exit===String(f.exit))));
  }
  function getFarthestTollTariffs(filters){
    const f=filters||{};
    return clone(state.farthestTolls.filter(row=>!f.road||row.road===String(f.road)));
  }
  function calculateTollCost(segments,vehicleClass,trips){
    const vehicle=String(vehicleClass||"").toUpperCase();
    const count=Number(trips);
    if(!Array.isArray(segments)||!segments.length)return {ok:false,reason:"route_segments_required",total:0,lines:[]};
    if(!["I","II","III","IV","V"].includes(vehicle))return {ok:false,reason:"unsupported_vehicle_class",total:0,lines:[]};
    if(!Number.isSafeInteger(count)||count<1)return {ok:false,reason:"positive_integer_trip_count_required",total:0,lines:[]};
    const tariffKey=vehicle==="I"?"classI":(["II","III"].includes(vehicle)?"classIIandIII":"classIVandV");
    const lines=[];
    for(const segment of segments){
      const matches=getTransportCostReferences({road:segment&&segment.road,entry:segment&&segment.entry,exit:segment&&segment.exit});
      if(matches.length!==1)return {ok:false,reason:matches.length?"ambiguous_route_segment":"route_segment_not_found",total:0,lines:[]};
      const rate=Number(matches[0].tariffs[tariffKey]);
      if(!Number.isFinite(rate)||rate<0)return {ok:false,reason:"invalid_route_tariff",total:0,lines:[]};
      lines.push({road:matches[0].road,entry:matches[0].entry,exit:matches[0].exit,vehicleClass:vehicle,ratePerTrip:rate,trips:count,subtotal:rate*count,decision:matches[0].decision,source:matches[0].source,sourceUrl:matches[0].sourceUrl});
    }
    return {ok:true,total:lines.reduce((sum,line)=>sum+line.subtotal,0),currency:"IDR",unit:"route_toll_total",vehicleClass:vehicle,tripsPerSegment:count,lines,evidenceStatus:"official_reference_calculation",scope:"toll_only_excludes_fuel_driver_loading_distance_and_non_toll_costs"};
  }
  function getStageQuote(commodityId,stage,options){
    const opts=options||{};
    let rows=getObservations(commodityId,stage).filter(row=>row.value!==null);
    if(opts.geography)rows=rows.filter(row=>normalizeGeo(row.geography)===normalizeGeo(opts.geography));
    else rows=rows.filter(row=>!row.geography||["indonesia","national","national_panel_average"].includes(normalizeGeo(row.geography)));
    const eligible=rows.filter(row=>{
      if(opts.includeGameParameters!==true&&row.evidenceStatus==="game_parameter")return false;
      if(opts.includeHistorical!==true&&row.evidenceStatus==="official_historical_observation")return false;
      if(opts.includeOwnerVerified!==true&&row.evidenceStatus==="owner_verified_field_price")return false;
      if(opts.includeReference!==true&&row.evidenceStatus==="official_reference")return false;
      if(opts.includeDerived!==true&&row.evidenceStatus==="derived_regional_fallback")return false;
      return true;
    });
    if(!eligible.length)return null;
    eligible.sort((a,b)=>String(b.period||"").localeCompare(String(a.period||"")));
    return eligible[0];
  }
  function audit(){
    const s=state.summary;
    return Object.assign({},clone(s),{
      catalogReferenceCoverage:s.catalogCount?s.mappedCommodityCount+"/"+s.catalogCount:"catalog_unavailable",
      dynamicPricesOverwritten:false,inventoryConverted:false,hppOverwritten:false,
      unknownStagesRemainNull:true,sourceSnapshotsAreNotLive:true,
      unmatchedSourceIds:Object.keys(state.externalById),
      transportCostReferencesApplied:false,farthestTollTariffsApplied:false
    });
  }
  const api={version:"1.1.0",stages:Object.freeze(STAGES.slice()),refresh,getObservations,getRegionalObservations,
    getExternalObservations,getInputCostReferences,getTransportCostReferences,getFarthestTollTariffs,calculateTollCost,getStageQuote,audit};
  root.AgroMarketReferences=api;
  if(root.MARKET_ENGINE)root.MARKET_ENGINE.references=api;
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
