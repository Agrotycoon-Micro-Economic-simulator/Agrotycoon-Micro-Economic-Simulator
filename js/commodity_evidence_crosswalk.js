/* 60-commodity research/game-price evidence crosswalk.
 * Research evidence remains immutable. This registry does not overwrite game prices.
 * A commodity is translation-ready only after a comparable observation and an
 * independently approved game anchor are both present.
 */
(function(root){
  "use strict";
  const evidenceByCommodity={
    kelapa:{status:"empirical_reference_available",sourceKeys:[],unit:"Rp/butir",marketStage:"producer_and_consumer_separate",period:"2002-2024",note:"Use 2024 producer Rp3,422/butir and consumer Rp6,061/butir as separate historical series; owner game anchor Rp3,500 is a separate game parameter."},
    jagung:{status:"empirical_reference_available",sourceKeys:["maizeNationalDemand","regionalConsumerPrices2025","sijagungCornProcurement2026"],unit:"Rp/kg",marketStage:"producer_or_consumer_by_series",period:"2025-2026",note:"Regional table labels jagung as JPK producer quote; SIJAGUNG is a separate feedmill-procurement stage at 14% moisture and must not be merged with farmgate or consumer quotes."},
    padi:{status:"empirical_reference_available",sourceKeys:["riceNationalFoodDemand"],unit:"kg gabah/modul 4 m2; national balance in tonne",marketStage:"farm_output_and_national_balance",period:"2024-2025",note:"Keep gabah GKG, rice output and household rice demand as distinct product forms and scopes."},
    cabai_merah:{status:"empirical_reference_available",sourceKeys:[],unit:"Rp/kg",marketStage:"producer",period:"2024",note:"BPS SEP 2024 producer observation and cost reference exist; recipe HPP and regional price calibration remain separate."},
    cabai_rawit:{status:"empirical_reference_available",sourceKeys:["regionalConsumerPrices2025"],unit:"Rp/kg",marketStage:"consumer",period:"2025",note:"Bapanas annual consumer reference; not a producer quote."},
    bawang_merah:{status:"empirical_reference_available",sourceKeys:["regionalConsumerPrices2025"],unit:"Rp/kg",marketStage:"consumer",period:"2025",note:"Bapanas annual consumer reference."},
    bawang_putih:{status:"empirical_reference_available",sourceKeys:["regionalConsumerPrices2025"],unit:"Rp/kg",marketStage:"consumer",period:"2025",note:"Bapanas annual consumer reference."},
    kedelai:{status:"empirical_reference_available",sourceKeys:["regionalConsumerPrices2025"],unit:"Rp/kg",marketStage:"consumer",period:"2025",note:"Bapanas annual consumer reference."},
    ayam_pedaging:{status:"partial_empirical_reference",sourceKeys:["poultryPopulation2025","feedPrices"],unit:"tonne/year output; Rp/kg feed",marketStage:"annual_output_and_input_cost",period:"2025-2026",note:"Annual meat output and feed quotes are not live-bird price or per-kg carcass price; unit economics incomplete."},
    ayam_petelur:{status:"partial_empirical_reference",sourceKeys:["poultryPopulation2025","feedPrices"],unit:"tonne/year output; Rp/kg feed",marketStage:"annual_output_and_input_cost",period:"2025-2026",note:"Egg output and layer-feed quotes do not establish complete egg farm HPP."},
    sapi_potong:{status:"partial_empirical_reference",sourceKeys:["livestockProduction2025"],unit:"tonne/year meat yield",marketStage:"annual_meat_output",period:"2025",note:"Meat yield is not live-animal price or carcass conversion."},
    kambing:{status:"partial_empirical_reference",sourceKeys:["livestockProduction2025"],unit:"tonne/year meat yield",marketStage:"annual_meat_output",period:"2025",note:"Meat yield is not live-animal price."},
    domba:{status:"partial_empirical_reference",sourceKeys:["livestockProduction2025"],unit:"tonne/year meat yield",marketStage:"annual_meat_output",period:"2025",note:"Meat yield is not live-animal price."},
    lele:{status:"partial_empirical_reference",sourceKeys:["aquacultureNationalProduction2024","aquacultureProvincialProduction2024Bps","aquacultureProducerPrices2024"],unit:"Rp/kg producer; tonne/year output",marketStage:"producer_price_and_annual_aquaculture_output",period:"2024",note:"BPS 2024 annual aquaculture producer price is separate from annual output; neither is daily marketable stock."},
    nila:{status:"partial_empirical_reference",sourceKeys:["aquacultureNationalProduction2024","aquacultureProvincialProduction2024Bps","aquacultureProducerPrices2024"],unit:"Rp/kg producer; tonne/year output",marketStage:"producer_price_and_annual_aquaculture_output",period:"2024",note:"BPS 2024 annual aquaculture producer price is separate from annual output; neither is daily marketable stock."},
    gurami:{status:"partial_empirical_reference",sourceKeys:["aquacultureNationalProduction2024","aquacultureProvincialProduction2024Bps","aquacultureProducerPrices2024"],unit:"Rp/kg producer; tonne/year output",marketStage:"producer_price_and_annual_aquaculture_output",period:"2024",note:"KKP/BPS output series conflict is preserved; BPS producer price is a separate Rp/kg series."},
    patin:{status:"partial_empirical_reference",sourceKeys:["aquacultureNationalProduction2024","aquacultureProvincialProduction2024Bps","aquacultureProducerPrices2024"],unit:"Rp/kg producer; tonne/year output",marketStage:"producer_price_and_annual_aquaculture_output",period:"2024",note:"KKP/BPS output series conflict is preserved; BPS producer price is a separate Rp/kg series."},
    sawi:{status:"partial_empirical_reference",sourceKeys:["horticultureNationalProduction2025","horticultureProducerPrices2024"],unit:"Rp/100 kg producer; tonne/year output",marketStage:"producer_price_and_annual_output",period:"2024-2025",note:"BPS producer quote is Rp/100 kg; national annual output and producer price are distinct observations."},
    alpukat:{status:"partial_empirical_reference",sourceKeys:["annualFruitProduction2025","horticultureProducerPrices2024"],unit:"Rp/100 kg producer; kg/year output",marketStage:"producer_price_and_annual_output",period:"2024-2025",note:"BPS 2024 producer quote uses Rp/100 kg; fruit output is annual national kg, not per-tree yield."},
    durian:{status:"partial_empirical_reference",sourceKeys:["annualFruitProduction2025","horticultureProducerPrices2024"],unit:"Rp/10 buah producer; kg/year output",marketStage:"producer_price_and_annual_output",period:"2024-2025",note:"BPS producer quote is per 10 pieces; do not convert to Rp/kg without observed average fruit weight."},
    melon:{status:"partial_empirical_reference",sourceKeys:["horticultureNationalProduction2025","horticultureProducerPrices2024"],unit:"Rp/100 kg producer; kg/year output",marketStage:"producer_price_and_annual_output",period:"2024-2025",note:"BPS producer quote is Rp/100 kg; preserve source unit."},
    nanas:{status:"partial_empirical_reference",sourceKeys:["annualFruitProduction2025","horticultureProducerPrices2024"],unit:"Rp/10 buah producer; kg/year output",marketStage:"producer_price_and_annual_output",period:"2024-2025",note:"BPS producer quote is per 10 pieces; do not convert to Rp/kg without observed average fruit weight."},
    jahe:{status:"partial_empirical_reference",sourceKeys:["biofarmakaProduction2025","kramatJatiWholesalePrices2024","localProducerPricesPonorogo2024"],unit:"Rp/kg producer and wholesale; kg/year output",marketStage:"producer_and_wholesale",period:"2024-2025",note:"Ponorogo producer price and Kramat Jati wholesale series are separate local market stages."},
    kunyit:{status:"partial_empirical_reference",sourceKeys:["biofarmakaProduction2025","kramatJatiWholesalePrices2024","localProducerPricesPonorogo2024"],unit:"Rp/kg producer and wholesale; kg/year output",marketStage:"producer_and_wholesale",period:"2024-2025",note:"Ponorogo producer price and Kramat Jati wholesale series are separate local market stages."},
    lengkuas:{status:"partial_empirical_reference",sourceKeys:["biofarmakaProduction2025","localProducerPricesPonorogo2024"],unit:"Rp/kg producer; kg/year output",marketStage:"producer",period:"2024",note:"Ponorogo local producer price is not a national price."},
    tebu:{status:"partial_empirical_reference",sourceKeys:["plantationProduction2024Partial","localProducerPricesPonorogo2024"],unit:"Rp/kg producer; tonne/year output",marketStage:"producer",period:"2024",note:"Ponorogo local producer price is not a national price."},
    tembakau:{status:"partial_empirical_reference",sourceKeys:["plantationSeasonalCropProduction2025Provisional","localProducerPricesPonorogo2024"],unit:"Rp/kg producer; tonne/year output",marketStage:"producer",period:"2024-2025",note:"Virginia and Javanese tobacco price forms remain separate; Ponorogo local prices are not national."},
    vanili:{status:"partial_empirical_reference",sourceKeys:["plantationSpicesProduction2025Provisional","kramatJatiWholesalePrices2024"],unit:"Rp/kg wholesale; tonne/year output",marketStage:"wholesale",period:"2024-2025",note:"Kramat Jati vanilla market grade/cure state is unspecified; not farmgate price."},
    sapi_perah:{status:"partial_empirical_reference",sourceKeys:["livestockCostStructure2024","livestockProduction2025","livestockPopulation2024","livestockBenchmarksUtp2024","dairyMilkProducerPrices2025"],unit:"Rp/litre producer milk purchase; annual output",marketStage:"cooperative_milk_purchase",period:"2025",note:"Named cooperative purchase prices paid to farmers; not retail milk or live-cow price."},
    teh:{status:"partial_empirical_reference",sourceKeys:["plantationProduction2024Partial","teaDomesticMarketPrices2020to2025"],unit:"Rp/kg domestic dried green tea; tonne/year output",marketStage:"domestic_market_wholesale",period:"2020-2025",note:"Ditjenbun domestic market prices refer to dried green tea, not farmgate green leaf."},
    domba:{status:"partial_empirical_reference",sourceKeys:["livestockCostStructure2024","livestockEnterpriseCensus2024","livestockProduction2025","livestockPopulation2024","livestockBenchmarksUtp2024","simponiSheepProducerPrices2026"],unit:"Rp/kgBH live sheep producer; cost-share index; annual output",marketStage:"producer",period:"2026-12-19_to_2026-12-23",note:"SIMPOni price is liveweight per kg body weight, not carcass/meat price."},
    jamur_tiram:{status:"partial_empirical_reference",sourceKeys:["horticultureNationalProduction2025","oysterMushroomProducerPriceCases"],unit:"Rp/kg fresh oyster mushroom producer; annual output",marketStage:"producer",period:"2023-2025",note:"Named farm cases only; not national average. Keep cycle sale example and local price range distinct."},
    stroberi:{status:"partial_empirical_reference",sourceKeys:["horticultureNationalProduction2025","strawberryProducerPrice2025"],unit:"Rp/kg fresh strawberry producer; annual output",marketStage:"producer",period:"2025",note:"Single BAZNAS supported farmer case, not national average."},
    kapas:{status:"partial_empirical_reference",sourceKeys:["plantationSeasonalCropProduction2025Provisional","cottonProducerPriceCase2024"],unit:"Rp/kg producer; tonne/year output",marketStage:"local_producer",period:"2024-2025",note:"Gumesa Lombok cotton farmer price case; kapas berbiji form and grade not further specified."},
    serai:{status:"partial_empirical_reference",sourceKeys:["biofarmakaProduction2025","culinaryLemongrassRetailPriceEvent2025"],unit:"Rp/kg retail; kg/year output",marketStage:"local_retail_event",period:"2025-12-17",note:"Aceh Timur retail quote during flood-related supply disruption; not producer or national baseline."},
    madu:{status:"partial_empirical_reference",sourceKeys:["honeyForestOutput2024","honeyProducerPriceCase2025"],unit:"Rp/litre producer linot; Rp/kg producer forest honey; litre/year and tonne/year forest output",marketStage:"local_beekeeping_producer_case",period:"2024-2025",note:"Aceh Besar producer case; honey linot and forest honey remain distinct units/forms; not national price."},
  };
  // Explicit source-to-commodity map. Keys refer only to datasets already curated in REAL_ECONOMIC_DATA.
  // Evidence classes are intentionally separate: output/stock/demand/input cost are not price quotes.
  const researchMap=Object.freeze({
    kelapa:{keys:["coconutPrices","plantationProduction2024Partial","kementanProducerPrices2024","utpCropBenchmarks2024"],types:["historical_price_series","regional_annual_production","full_provincial_producer_price_series_2020_2024","utp_cost_yield_benchmark_per_100_trees"],price:"owner_benchmark_protected_historical_producer_series_separate",stage:["producer","consumer"],note:"Owner's es-kelapa benchmark is protected and is not calibrated from this research series."},
    jagung:{keys:["foodPrices","regionalConsumerPrices2025","maizeNationalDemand","sijagungCornProcurement2026","maizeProduction2024","maizeProduction2025","maizeProvincialProduction2025Partial","maizeProvincialProduction2025Provisional","bpsProducerPriceExtremes2024","kementanProducerPrices2024","utpCropBenchmarks2024"],types:["national_price_observation","regional_price_observation","feedmill_procurement_price_ka14","demand_balance","national_production","partial_regional_production","historical_regional_price_extremes","full_provincial_producer_price_series_2020_2024","utp_cost_yield_benchmark_per_hectare"],price:"regional_producer_price_series",stage:["producer"]},
    padi:{keys:["riceNationalFoodDemand","paddyProvincialProduction2025","utpCropBenchmarks2024"],types:["demand_balance","provincial_production","utp_cost_yield_benchmark_gkp_per_hectare"],price:"price_benchmark_in_commodity_economics_quality_gate",stage:["producer"],economicsKey:"padi"},
    bawang_merah:{keys:["foodPrices","regionalConsumerPrices2025","horticultureNationalProduction2025","bpsProducerPriceExtremes2024","kementanProducerPrices2024","utpCropBenchmarks2024"],types:["national_price_observation","regional_price_observation","national_production","historical_regional_price_extremes","full_provincial_producer_price_series_2020_2024","utp_cost_yield_benchmark_per_hectare"],price:"regional_consumer_and_historical_producer_price_series",stage:["consumer","producer"]},
    bawang_putih:{keys:["foodPrices","regionalConsumerPrices2025","horticultureNationalProduction2025","kementanProducerPrices2024"],types:["national_price_observation","regional_price_observation","national_production","full_provincial_producer_price_series_2020_2024"],price:"regional_consumer_and_historical_producer_price_series",stage:["consumer","producer"]},
    cabai_merah:{keys:["foodPrices","regionalConsumerPrices2025","horticultureNationalProduction2025","kementanProducerPrices2024"],types:["national_price_observation","regional_price_observation","national_production","full_provincial_producer_price_series_2020_2024"],price:"regional_consumer_and_structured_producer_price_series",stage:["consumer","producer"],economicsKey:"cabai_merah"},
    cabai_rawit:{keys:["foodPrices","regionalConsumerPrices2025","horticultureNationalProduction2025","kementanProducerPrices2024","utpCropBenchmarks2024"],types:["national_price_observation","regional_price_observation","national_production","full_provincial_producer_price_series_2020_2024","utp_cost_yield_benchmark_per_hectare"],price:"regional_consumer_and_structured_producer_price_series",stage:["consumer","producer"]},
    tomat:{keys:["horticultureNationalProduction2025","bpsProducerPriceExtremes2024","kementanProducerPrices2024"],types:["national_production","historical_regional_price_extremes","full_provincial_producer_price_series_2020_2024"],price:"full_regional_producer_price_series_2020_2024",stage:["producer"]},
    kentang:{keys:["horticultureNationalProduction2025","kementanProducerPrices2024"],types:["national_production","full_provincial_producer_price_series_2020_2024"],price:"full_regional_producer_price_series_2020_2024",stage:["producer"]},
    ubi_kayu:{keys:["bpsProducerPriceExtremes2024","kementanProducerPrices2024","secondaryCropProduction2024"],types:["historical_regional_price_extremes","full_provincial_producer_price_series_2020_2024","provincial_annual_production_2024"],price:"full_regional_producer_price_series_2020_2024",stage:["producer"]},
    ubi_jalar:{keys:["kementanProducerPrices2024","secondaryCropProduction2024"],types:["cultivation_guide","full_provincial_producer_price_series_2020_2024","provincial_annual_production_2024"],price:"full_regional_producer_price_series_2020_2024",stage:["producer"]},
    kedelai:{keys:["regionalConsumerPrices2025","kementanProducerPrices2024","secondaryCropProduction2024"],types:["regional_price_observation","full_provincial_producer_price_series_2020_2024","provincial_annual_production_2024"],price:"regional_consumer_and_producer_price_series",stage:["consumer","producer"]},
    kacang_tanah:{keys:["kementanProducerPrices2024","secondaryCropProduction2024"],types:["full_provincial_producer_price_series_2020_2024","provincial_annual_production_2024"],price:"full_regional_producer_price_series_2020_2024",stage:["producer"]},
    kacang_hijau:{keys:["kementanProducerPrices2024","secondaryCropProduction2024"],types:["full_provincial_producer_price_series_2020_2024","provincial_annual_production_2024"],price:"full_regional_producer_price_series_2020_2024",stage:["producer"]},
    kacang_panjang:{keys:["horticultureNationalProduction2025","kementanProducerPrices2024"],types:["national_production","full_provincial_producer_price_series_2020_2024"],price:"full_regional_producer_price_series_2020_2024",stage:["producer"]},
    mentimun:{keys:["horticultureNationalProduction2025","kementanProducerPrices2024"],types:["national_production","full_provincial_producer_price_series_2020_2024"],price:"full_regional_producer_price_series_2020_2024",stage:["producer"]},
    terong:{keys:["horticultureNationalProduction2025","kementanProducerPrices2024"],types:["national_production","full_provincial_producer_price_series_2020_2024"],price:"producer_price_series_long_eggplant_form_gate",stage:["producer"]},
    bayam:{keys:["horticultureNationalProduction2025","kementanProducerPrices2024"],types:["national_production","full_provincial_producer_price_series_2020_2024"],price:"historical_regional_producer_price_series",stage:["producer"]},
    kangkung:{keys:["horticultureNationalProduction2025","kementanProducerPrices2024"],types:["national_production","full_provincial_producer_price_series_2020_2024"],price:"full_regional_producer_price_series_2020_2024",stage:["producer"]},
    sawi:{keys:["horticultureNationalProduction2025","horticultureProducerPrices2024"],types:["national_production","producer_price_2024"],price:"official_bps_2024_producer_price_annual_average",stage:["producer"]},
    kubis:{keys:["horticultureNationalProduction2025","kementanProducerPrices2024"],types:["national_production","full_provincial_producer_price_series_2020_2024"],price:"full_regional_producer_price_series_2020_2024",stage:["producer"]},
    wortel:{keys:["horticultureNationalProduction2025","kementanProducerPrices2024"],types:["national_production","full_provincial_producer_price_series_2020_2024"],price:"full_regional_producer_price_series_2020_2024",stage:["producer"]},
    jahe:{keys:["biofarmakaProduction2025","kramatJatiWholesalePrices2024","localProducerPricesPonorogo2024"],types:["national_production","central_market_wholesale_price_2024","local_producer_price_2024"],price:"local_producer_and_wholesale_price_reference",stage:["producer","wholesale"]},
    kunyit:{keys:["biofarmakaProduction2025","kramatJatiWholesalePrices2024","localProducerPricesPonorogo2024"],types:["national_production","central_market_wholesale_price_2024","local_producer_price_2024"],price:"local_producer_and_wholesale_price_reference",stage:["producer","wholesale"]},
    lengkuas:{keys:["biofarmakaProduction2025","localProducerPricesPonorogo2024"],types:["national_production","local_producer_price_2024"],price:"local_district_producer_price_2024",stage:["producer"]},
    serai:{keys:["biofarmakaProduction2025","culinaryLemongrassRetailPriceEvent2025"],types:["national_biofarmaka_output","local_retail_event_price_2025"],price:"local_retail_event_price_only_2025",stage:["retail"]},
    tebu:{keys:["plantationProduction2024Partial","localProducerPricesPonorogo2024"],types:["regional_annual_production","local_producer_price_2024"],price:"local_district_producer_price_2024",stage:["producer"]},
    kopi:{keys:["plantationProduction2024Partial","kementanProducerPrices2024"],types:["regional_annual_production","full_provincial_producer_price_series_2020_2024"],price:"robusta_producer_price_series_variety_gate",stage:["producer"]},
    kakao:{keys:["plantationProduction2024Partial","kementanProducerPrices2024"],types:["regional_annual_production","full_provincial_producer_price_series_2020_2024"],price:"full_regional_producer_price_series_2020_2024",stage:["producer"]},
    teh:{keys:["plantationProduction2024Partial","teaDomesticMarketPrices2020to2025"],types:["regional_annual_production","domestic_market_annual_average_2020_2025"],price:"official_ditjenbun_domestic_market_price_2025",stage:["wholesale"]},
    karet:{keys:["plantationProduction2024Partial","bpsProducerPriceExtremes2024","kementanProducerPrices2024"],types:["regional_annual_production","historical_regional_price_extremes","full_provincial_producer_price_series_2020_2024"],price:"full_regional_producer_price_series_form_gate",stage:["producer"]},
    kelapa_sawit:{keys:["plantationProduction2024Partial","bpsProducerPriceExtremes2024","kementanProducerPrices2024"],types:["regional_annual_production","historical_regional_price_extremes","full_provincial_producer_price_series_2020_2024"],price:"full_regional_producer_price_series_form_gate",stage:["producer"]},
    pisang:{keys:["kementanProducerPrices2024"],types:["full_provincial_producer_price_series_2020_2024"],price:"pisang_ambon_product_form_gate",stage:["producer"]},
    pepaya:{keys:["bpsProducerPriceExtremes2024","kementanProducerPrices2024"],types:["historical_regional_price_extremes","full_provincial_producer_price_series_2020_2024"],price:"full_regional_producer_price_series_2020_2024",stage:["producer"]},
    mangga:{keys:["kementanProducerPrices2024"],types:["full_provincial_producer_price_series_2020_2024"],price:"regional_price_source_anomaly_review_gate",stage:["producer"]},
    durian:{keys:["annualFruitProduction2025","horticultureProducerPrices2024"],types:["national_production","producer_price_2024"],price:"official_bps_2024_producer_price_annual_average",stage:["producer"]},
    alpukat:{keys:["annualFruitProduction2025","horticultureProducerPrices2024"],types:["national_production","producer_price_2024"],price:"official_bps_2024_producer_price_annual_average",stage:["producer"]},
    jeruk:{keys:["bpsProducerPriceExtremes2024","kementanProducerPrices2024"],types:["historical_regional_price_extremes","full_provincial_producer_price_series_2020_2024"],price:"full_regional_producer_price_series_2020_2024",stage:["producer"]},
    nanas:{keys:["annualFruitProduction2025","horticultureProducerPrices2024"],types:["national_production","producer_price_2024"],price:"official_bps_2024_producer_price_annual_average",stage:["producer"]},
    semangka:{keys:["horticultureNationalProduction2025","kementanProducerPrices2024"],types:["national_production","full_provincial_producer_price_series_2020_2024"],price:"full_regional_producer_price_series_2020_2024",stage:["producer"]},
    melon:{keys:["horticultureNationalProduction2025","horticultureProducerPrices2024"],types:["national_production","producer_price_2024"],price:"official_bps_2024_producer_price_annual_average",stage:["producer"]},
    stroberi:{keys:["horticultureNationalProduction2025","strawberryProducerPrice2025"],types:["national_production","local_farmer_case_price_2025"],price:"official_baznas_farmer_case_price_2025",stage:["producer"]},
    vanili:{keys:["plantationSpicesProduction2025Provisional","kramatJatiWholesalePrices2024"],types:["provisional_national_production","central_market_wholesale_price_2024"],price:"central_market_wholesale_price_2024",stage:["wholesale"]},
    lada:{keys:["kementanProducerPrices2024"],types:["full_provincial_producer_price_series_2020_2024"],price:"full_regional_producer_price_series_grade_gate",stage:["producer"]},
    kapas:{keys:["plantationSeasonalCropProduction2025Provisional","cottonProducerPriceCase2024"],types:["provisional_national_production","local_farmer_producer_price_case_2024"],price:"local_cotton_producer_price_case_2024",stage:["producer"]},
    tembakau:{keys:["plantationSeasonalCropProduction2025Provisional","localProducerPricesPonorogo2024"],types:["provisional_national_production","local_producer_price_2024"],price:"local_district_producer_price_2024",stage:["producer"]},
    ayam_pedaging:{keys:["livestockCostStructure2024","livestockPrices2024","livestockProduction2025","poultryPopulation2025","feedPrices","utpBroilerBenchmark2024","bpsLivestockFishProducerPriceExtremes2024","kementanProducerPrices2024","kementanPusdatinLivestockProducerPrices2025"],types:["cost_structure_percentage_benchmark_2024","producer_price_observation","consumer_price_observation","annual_output","population","input_cost","farm_cost_benchmark","historical_regional_price_extremes","full_provincial_producer_price_series_2020_2024","national_monthly_producer_price_2025"],price:"generic_live_chicken_price_subtype_gate",stage:["producer_live_weight","consumer_meat","producer"]},
    ayam_petelur:{keys:["livestockPrices2024","livestockProduction2025","poultryPopulation2025","feedPrices","kementanPusdatinLivestockProducerPrices2025"],types:["producer_price_observation","consumer_price_observation","annual_output","population","input_cost","national_monthly_egg_producer_price_2025"],price:"historical_egg_producer_and_consumer_price_series",stage:["producer","consumer"]},
    bebek:{keys:["livestockCostStructure2024","livestockProduction2025","poultryPopulation2025","livestockBenchmarksUtp2024","kementanProducerPrices2024"],types:["cost_structure_percentage_benchmark_2024","annual_output","population","farm_cost_benchmark","full_provincial_producer_price_series_2020_2024"],price:"live_duck_price_anchor_magnitude_gate",stage:["producer_live_weight","producer"]},
    kambing:{keys:["livestockCostStructure2024","livestockEnterpriseCensus2024","livestockProduction2025","livestockPopulation2024","livestockBenchmarksUtp2024","kementanProducerPrices2024"],types:["cost_structure_percentage_benchmark_2024","enterprise_census_summary_2024","annual_output","population","farm_cost_benchmark","full_provincial_producer_price_series_2020_2024"],price:"full_regional_liveweight_producer_price_series",stage:["producer_live_weight","producer"]},
    sapi_potong:{keys:["livestockCostStructure2024","livestockEnterpriseCensus2024","livestockPrices2024","livestockProduction2025","livestockPopulation2024","livestockBenchmarksUtp2024","bpsLivestockFishProducerPriceExtremes2024","kementanProducerPrices2024"],types:["cost_structure_percentage_benchmark_2024","enterprise_census_summary_2024","producer_price_observation","consumer_price_observation","annual_output","population","farm_cost_benchmark","historical_regional_price_extremes","full_provincial_producer_price_series_2020_2024"],price:"full_regional_liveweight_producer_price_and_beef_consumer_series_separate_forms",stage:["producer_live_weight","consumer_beef","producer"]},
    sapi_perah:{keys:["livestockCostStructure2024","livestockProduction2025","livestockPopulation2024","livestockBenchmarksUtp2024","dairyMilkProducerPrices2025"],types:["cost_structure_percentage_benchmark_2024","annual_output","population","farm_cost_benchmark","cooperative_milk_purchase_price_2025"],price:"official_cooperative_milk_purchase_price_2025",stage:["producer"]},
    domba:{keys:["livestockCostStructure2024","livestockEnterpriseCensus2024","livestockProduction2025","livestockPopulation2024","livestockBenchmarksUtp2024","simponiSheepProducerPrices2026"],types:["cost_structure_percentage_benchmark_2024","enterprise_census_summary_2024","annual_output","population","farm_cost_benchmark","daily_live_sheep_producer_price_2026"],price:"official_simponi_daily_live_sheep_producer_price",stage:["producer"]},
    lele:{keys:["aquacultureNationalProduction2024","aquacultureProvincialProduction2024Bps","aquacultureProducerPrices2024"],types:["national_output","provincial_output","producer_price_2024"],price:"official_bps_2024_aquaculture_producer_price_series",stage:["producer"]},
    nila:{keys:["aquacultureNationalProduction2024","aquacultureProvincialProduction2024Bps","bpsLivestockFishProducerPriceExtremes2024","aquacultureProducerPrices2024"],types:["national_output","provincial_output","historical_regional_price_extremes","producer_price_2024"],price:"official_bps_2024_aquaculture_producer_price_series",stage:["producer"]},
    gurami:{keys:["aquacultureNationalProduction2024","aquacultureProvincialProduction2024Bps","bpsLivestockFishProducerPriceExtremes2024","aquacultureProducerPrices2024"],types:["national_output","provincial_output","historical_regional_price_extremes","producer_price_2024"],price:"official_bps_2024_aquaculture_producer_price_series",stage:["producer"]},
    udang_vaname:{keys:["bpsSumenepVannameiAquaculture2024"],types:["local_species_specific_aquaculture_output_and_weighted_valuation"],price:"no_comparable_national_price_series_local_output_valuation_only",stage:["aquaculture_output_valuation"]},
    patin:{keys:["aquacultureNationalProduction2024","aquacultureProvincialProduction2024Bps","aquacultureProducerPrices2024"],types:["national_output","provincial_output","producer_price_2024"],price:"official_bps_2024_aquaculture_producer_price_series",stage:["producer"]},
    madu:{keys:["honeyForestOutput2024","honeyProducerPriceCase2025"],types:["forest_product_output_litre_and_tonne","local_beekeeping_producer_price_case_2025"],price:"local_beekeeping_producer_case_2025",stage:["producer"]},
    jamur_tiram:{keys:["horticultureNationalProduction2025","oysterMushroomProducerPriceCases"],types:["national_production","local_farm_producer_price_cases"],price:"local_oyster_mushroom_farm_price_cases_2023_2025",stage:["producer"]},
  });
  const REGIONAL_PRICE_DRIVER_CANDIDATES=Object.freeze([
    "local_supply_and_production_capacity","seasonality_and_harvest_calendar","product_grade_and_quality",
    "distance_to_producer_and_market","freight_fuel_toll_and_route_availability","storage_cold_chain_and_shrinkage",
    "local_household_and_non_household_demand","market_stage_and_intermediary_margin","policy_and_market_access"
  ]);
  function buildRegionalPriceEvidence(researchData,commodityId){
    const dataset=researchData&&researchData.regionalConsumerPrices2025;
    if(!dataset||!Array.isArray(dataset.columns)||!dataset.records)return null;
    const index=dataset.columns.indexOf(commodityId);
    if(index<0)return null;
    const nationalRow=dataset.records.national;
    const nationalValue=Array.isArray(nationalRow)?nationalRow[index]:null;
    if(!(typeof nationalValue==="number"&&nationalValue>0))return null;
    const records=[];
    Object.keys(dataset.records).filter(region=>region!=="national").forEach(region=>{
      const row=dataset.records[region];
      const value=Array.isArray(row)?row[index]:null;
      if(typeof value==="number"&&value>0){
        records.push(Object.freeze({region,value,unit:"Rp/kg",period:"2025",
          marketStage:commodityId==="jagung"?"producer":"consumer",qualityStatus:"verified",
          nationalReference:nationalValue,regionalFactor:value/nationalValue,
          observedDifferencePct:(value/nationalValue-1)*100,
          evidenceStatus:"official_regional_observation",
          causalAttributionStatus:"not_causally_decomposed"}));
      }
    });
    const exactRegions=new Set(records.map(row=>row.region));
    const fallbackRecords=(dataset.regionalFallbacks||[]).filter(row=>row.commodity===commodityId&&!exactRegions.has(row.province))
      .map(row=>Object.freeze({region:row.province,value:row.value,unit:row.unit||"Rp/kg",
        period:row.period||"2025",marketStage:commodityId==="jagung"?"producer":"consumer",
        qualityStatus:"derived",evidenceStatus:row.status,referenceProvince:row.referenceProvince,
        markupAppliedPct:row.markupAppliedPct||0,markupCapPct:row.markupCapPct||null,
        note:row.note||null,causalAttributionStatus:"derived_nearest_region_reference_not_direct_observation"}));
    return Object.freeze({commodityId,unit:"Rp/kg",period:"2025",
      marketStage:commodityId==="jagung"?"producer":"consumer",
      nationalReference:nationalValue,records:Object.freeze(records),
      fallbackRecords:Object.freeze(fallbackRecords),
      exactRegionalObservationCount:records.length,
      derivedRegionalFallbackCount:fallbackRecords.length,
      regionalCoverageCount:records.length+fallbackRecords.length,
      source:dataset.source&&dataset.source.url||null,
      fallbackPolicy:dataset.fallbackPolicy||null,
      factorMeaning:"Observed regional-to-national price ratio; it combines all local conditions and is not a causal estimate of any single driver.",
      driverCandidates:REGIONAL_PRICE_DRIVER_CANDIDATES,
      gameTranslationStatus:"research_factor_available_game_price_translation_not_yet_approved"});
  }
  function buildRegionalCostDriverEvidence(data,commodityId){
    const fuel=data&&data.fuelPriceSnapshots;
    const toll=data&&data.tollSegments;
    const fertilizer=data&&data.fertilizerSubsidyHET;
    const feed=data&&data.feedPrices;
    const cornProcurement=data&&data.sijagungCornProcurement2026;
    const fuelGroups=fuel&&Array.isArray(fuel.records)?fuel.records.map(group=>Object.freeze({
      region:group.region,provinces:Object.freeze((group.provinces||[]).slice()),
      localities:Object.freeze((group.localities||[]).slice()),
      prices:Object.freeze(Object.assign({},group.prices||{})),
      provinceOverrides:Object.freeze(Object.assign({},group.provinceOverrides||{}))
    })):[];
    const provinceFuelRecords=[];
    fuelGroups.forEach(group=>{
      group.provinces.forEach(province=>{
        const override=group.provinceOverrides[province]||{};
        provinceFuelRecords.push(Object.freeze({province,regionGroup:group.region,
          prices:Object.freeze(Object.assign({},group.prices,override))}));
      });
    });
    const plantIds=new Set(["padi","jagung","bawang_merah","bawang_putih","cabai_merah","cabai_rawit",
      "tomat","kentang","ubi_kayu","ubi_jalar","kedelai","kacang_tanah","kacang_hijau",
      "kacang_panjang","mentimun","terong","bayam","kangkung","sawi","kubis","wortel",
      "jahe","kunyit","lengkuas","serai","tebu","kopi","kakao","teh","karet","kelapa_sawit",
      "pisang","pepaya","mangga","durian","alpukat","jeruk","nanas","semangka","melon",
      "stroberi","vanili","lada","kapas","tembakau","kelapa","jamur_tiram"]);
    const livestockIds=new Set(["ayam_pedaging","ayam_petelur","bebek","kambing","sapi_potong","sapi_perah","domba"]);
    return Object.freeze({
      fuel:fuel?Object.freeze({sourceKey:"fuelPriceSnapshots",period:fuel.period,unit:fuel.unit,
        coverageStatus:fuel.coverageStatus,regionGroupCount:fuelGroups.length,
        provinceRecordCount:provinceFuelRecords.length,regionGroups:Object.freeze(fuelGroups),
        provinceRecords:Object.freeze(provinceFuelRecords),note:fuel.note}):null,
      toll:toll?Object.freeze({sourceKey:"tollSegments",segmentCount:toll.length,
        coverageStatus:"partial_official_segment_coverage_missing_routes_are_not_zero",
        segments:Object.freeze(toll.map(row=>Object.freeze(Object.assign({},row))))}):null,
      fertilizer:plantIds.has(commodityId)&&Array.isArray(fertilizer)
        ?Object.freeze({sourceKey:"fertilizerSubsidyHET",records:Object.freeze(fertilizer.map(row=>Object.freeze(Object.assign({},row)))),
          eligibility:"eligible_users_and_eligible_commodities_only_not_general_market_price"}):null,
      feed:livestockIds.has(commodityId)&&Array.isArray(feed)
        ?Object.freeze({sourceKey:"feedPrices",records:Object.freeze(feed.map(row=>Object.freeze(Object.assign({},row)))),
          unit:"Rp/kg",note:"Feed prices are input-cost references; recipe quantity and FCR must be separately verified."}):null,
      cornFeedmillProcurement:commodityId==="jagung"&&cornProcurement?Object.freeze({sourceKey:"sijagungCornProcurement2026",sourceId:cornProcurement.sourceId,period:cornProcurement.referencePeriod,productForm:cornProcurement.productForm,moistureContentPct:cornProcurement.moistureContentPct,marketStage:cornProcurement.marketStage,priceUnit:cornProcurement.priceUnit,volumeUnit:cornProcurement.volumeUnit,national:Object.freeze(Object.assign({},cornProcurement.national)),regionGroups:Object.freeze(cornProcurement.regionGroups.map(row=>Object.freeze(Object.assign({},row)))),subregions:Object.freeze(cornProcurement.subregions.map(row=>Object.freeze(Object.assign({},row,{provinceIds:Object.freeze(row.provinceIds.slice())})))),arithmeticAudit:Object.freeze(Object.assign({},cornProcurement.arithmeticAudit)),runtimePriceApplied:false,gamePriceTranslationAllowed:false}):null,
      causalAttributionStatus:"candidate_cost_drivers_only_not_a_causal_price_decomposition"
    });
  }
  function buildKementanRegionalPriceEvidence(data,commodityId){
    const dataset=data&&data.kementanProducerPrices2024;
    const item=dataset&&dataset.records&&dataset.records[commodityId];
    if(!item)return null;
    const yearIndex=item.years.indexOf(2024);
    if(yearIndex<0)return null;
    const nationalReference=item.national[yearIndex];
    const evidenceUnit=item.unit||dataset.unit;
    const history=[],records=[],missingRegions=[];
    dataset.provinces.forEach((province,index)=>{
      const values=item.values[index]||[];
      const value=values[yearIndex];
      const region=province.toLowerCase().replace(/\./g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
      history.push(Object.freeze({region,provinceName:province,
        valuesByYear:Object.freeze(Object.fromEntries(item.years.map((year,i)=>[year,values[i]===undefined?null:values[i]])))}));
      if(typeof value==="number"&&value>0){
        records.push(Object.freeze({region,provinceName:province,value,unit:evidenceUnit,
          period:"2024",marketStage:"producer",qualityStatus:"verified",
          evidenceStatus:"official_provincial_annual_average",
          nationalReference,regionalFactor:value/nationalReference,
          productForm:item.productForm,sourceTable:item.table}));
      }else missingRegions.push(region);
    });
    return Object.freeze({commodityId,unit:evidenceUnit,period:"2024",
      gameAnchorUnit:item.gameAnchorUnit||null,anchorUnitNote:item.anchorUnitNote||null,
      historicalYears:Object.freeze(item.years.slice()),marketStage:"producer",
      productForm:item.productForm,nationalReference,
      nationalSeries:Object.freeze(Object.fromEntries(item.years.map((year,i)=>[year,item.national[i]]))),
      history:Object.freeze(history),records:Object.freeze(records),
      exactRegionalObservationCount:records.length,missingRegions:Object.freeze(missingRegions),
      regionalCoverageCount:records.length,provinceCount:dataset.provinceCoverage,
      coverageStatus:"37_province_matrix_with_published_null_cells_preserved",
      translationEligibility:item.translationEligibility===false?false:"relative_regional_preview_only",
      translationStatus:item.translationStatus||"relative_regional_translation_preview_only_existing_game_anchor_and_market_stage_pending_approval",
      source:dataset.source.url,sourcePublisher:dataset.publisher,
      sourceTable:item.table,causalAttributionStatus:"regional_price_factors_are_observed_combined_outcomes"});
  }
  function buildHistoricalRegionalPriceEvidence(data,commodityId){
    const candidates=[
      data&&data.bpsProducerPriceExtremes2024,
      data&&data.bpsLivestockFishProducerPriceExtremes2024
    ].filter(Boolean);
    let dataset=null,item=null;
    for(const candidate of candidates){
      if(candidate.records&&candidate.records[commodityId]){dataset=candidate;item=candidate.records[commodityId];break;}
    }
    if(!item)return null;
    const factor=item.sourceUnit==="Rp/100 kg"?0.01:1;
    const normalizedUnit=item.normalizedUnit||(factor===0.01?"Rp/kg":item.sourceUnit);
    const nationalReference=Number.isFinite(item.nationalAverageSource)?item.nationalAverageSource*factor:null;
    const records=["high","low"].map(rank=>{
      const source=item[rank];
      const value=source.sourceValue*factor;
      return Object.freeze({region:source.province,value,sourceValue:source.sourceValue,
        sourceUnit:item.sourceUnit,unit:normalizedUnit,period:"2024 annual average",
        marketStage:"producer",qualityStatus:"verified",
        evidenceStatus:"official_published_regional_extreme",rank,
        nationalReference,regionalFactor:nationalReference?value/nationalReference:null,
        productForm:item.productForm,translationEligibility:item.translationEligibility,
        blockingReason:item.blockingReason});
    });
    return Object.freeze({commodityId,unit:normalizedUnit,sourceUnit:item.sourceUnit,
      period:"2024 annual average",marketStage:"producer",productForm:item.productForm,
      nationalReference,records:Object.freeze(records),exactRegionalObservationCount:2,
      regionalCoverageCount:2,provinceCoverage:dataset.coverage,
      coverageStatus:"two_published_extreme_provinces_only_not_full_regional_matrix",
      translationEligibility:item.translationEligibility,
      translationStatus:"blocked_until_product_form_grade_and_game_anchor_comparability_review",
      blockingReason:item.blockingReason,source:dataset.source.officialUrl,
      sourcePublication:dataset.source.title,
      surveyMethod:dataset.surveyMethod||null,
      driverCandidates:REGIONAL_PRICE_DRIVER_CANDIDATES,
      causalAttributionStatus:"published_extremes_do_not_decompose_causal_drivers"});
  }
  // Attach regional production/population observations already curated in REAL_ECONOMIC_DATA.
  // Annual output and standing population are not daily market stock or demand.
  function buildRegionalSupplyEvidence(data,commodityId){
    const series=[];
    const add=(key,measure,unit,productForm,records,extractor,period,status,runtimeUse,metadata)=>{
      if(!records||typeof records!=="object")return;
      const rows=[],missingRegions=[];
      Object.keys(records).forEach(region=>{
        const raw=extractor(records[region],region);
        if(raw===null||raw===undefined||!Number.isFinite(Number(raw))){
          missingRegions.push(region);
          return;
        }
        rows.push(Object.freeze({region,value:Number(raw)}));
      });
      if(rows.length)series.push(Object.freeze(Object.assign({sourceKey:key,measure,unit,productForm,period,status,
        records:Object.freeze(rows),observationCount:rows.length,missingRegions:Object.freeze(missingRegions),
        runtimeUse:runtimeUse||"reference_only_not_daily_market_supply"},metadata||{})));
    };
    if(commodityId==="padi"){
      const d=data.paddyProvincialProduction2025;
      if(d)add("paddyProvincialProduction2025","annual_production","tonne GKG/year",d.product,
        d.records,(row)=>row&&row.productionTonGkg,d.referenceYear,d.status,d.runtimeUse);
    }
    const honey=data.honeyForestOutput2024;
    const honeyRecord=honey&&honey.records&&honey.records[commodityId];
    if(honeyRecord&&Array.isArray(honeyRecord.components))for(const component of honeyRecord.components){
      if(Number.isFinite(component.productionValue))add({
        sourceKey:"honeyForestOutput2024",publisher:honey.source.publisher,title:honey.source.title,
        sourceUrl:honey.source.officialUrl,sourceLocator:"Appendix 7 and Appendix 9, printed pages 48–51",
        referenceYear:honey.referenceYear,sourceValue:component.productionValue,sourceUnit:component.unit,
        value:component.productionValue,unit:component.unit,productForm:component.productForm,
        qualityStatus:honey.source.qualityStatus
      });
    }
    const biofarmaka=data.biofarmakaProduction2025;
    const bioRecord=biofarmaka&&biofarmaka.records&&biofarmaka.records[commodityId];
    if(bioRecord&&Number.isFinite(bioRecord.productionKg))add({
      sourceKey:"biofarmakaProduction2025",publisher:biofarmaka.source.publisher,title:biofarmaka.source.title,
      sourceUrl:biofarmaka.source.url,referenceYear:biofarmaka.referenceYear,sourceValue:bioRecord.productionKg,
      sourceUnit:"kg/year",value:bioRecord.productionKg,unit:"kg/year",productForm:bioRecord.sourceCommodity,
      qualityStatus:biofarmaka.source.qualityStatus
    });
    const seasonalPlantation=data.plantationSeasonalCropProduction2025Provisional;
    const seasonalRecord=seasonalPlantation&&seasonalPlantation.records&&seasonalPlantation.records[commodityId];
    if(seasonalRecord&&Number.isFinite(seasonalRecord.productionTon))add({
      sourceKey:"plantationSeasonalCropProduction2025Provisional",publisher:seasonalPlantation.source.publisher,
      title:seasonalPlantation.source.title,sourceUrl:seasonalPlantation.source.url,sourceLocator:seasonalPlantation.source.sourceLocator,
      referenceYear:seasonalPlantation.referenceYear,sourceValue:seasonalRecord.productionTon,sourceUnit:"tonne/year",
      value:seasonalRecord.productionTon,unit:"tonne/year",productForm:seasonalRecord.productForm,
      qualityStatus:seasonalPlantation.source.qualityStatus
    });
    const bpsVannamei=data.bpsSumenepVannameiAquaculture2024;
    const bpsVannameiRecord=bpsVannamei&&bpsVannamei.records&&bpsVannamei.records[commodityId];
    if(bpsVannameiRecord&&Number.isFinite(bpsVannameiRecord.productionTon))add({
      sourceKey:"bpsSumenepVannameiAquaculture2024",publisher:bpsVannamei.source.publisher,title:bpsVannamei.source.title,
      sourceUrl:bpsVannamei.source.url,sourceLocator:bpsVannamei.source.sourceLocator,referenceYear:bpsVannamei.referenceYear,
      sourceValue:bpsVannameiRecord.productionTon,sourceUnit:"tonne/year",value:bpsVannameiRecord.productionTon,
      unit:"tonne/year",productForm:bpsVannameiRecord.productForm,geography:bpsVannamei.geography,
      qualityStatus:bpsVannamei.source.qualityStatus
    });
    const vannamei=data.vannameiAquacultureProductionDraft2024;
    const vannameiRecord=vannamei&&vannamei.records&&vannamei.records[commodityId];
    if(vannameiRecord&&Number.isFinite(vannameiRecord.productionTon))add({
      sourceKey:"vannameiAquacultureProductionDraft2024",publisher:vannamei.source.publisher,title:vannamei.source.title,
      sourceUrl:vannamei.source.url,sourceLocator:vannamei.source.sourceLocator,referenceYear:vannamei.referenceYear,
      sourceValue:vannameiRecord.productionTon,sourceUnit:"tonne/year",value:vannameiRecord.productionTon,
      unit:"tonne/year",productForm:vannameiRecord.productForm,qualityStatus:vannamei.source.qualityStatus
    });
    const fruit=data.annualFruitProduction2025;
    const fruitRecord=fruit&&fruit.records&&fruit.records[commodityId];
    if(fruitRecord){
      const fruitParts=Array.isArray(fruitRecord.components)?fruitRecord.components:[fruitRecord];
      for(const part of fruitParts)if(Number.isFinite(part.productionKg))add({
        sourceKey:"annualFruitProduction2025",publisher:fruit.source.publisher,title:fruit.source.title,sourceUrl:fruit.source.url,
        referenceYear:fruit.referenceYear,sourceValue:part.productionQuintal,sourceUnit:"quintal/year",
        value:part.productionKg,unit:"kg/year",translatedUnit:"kg/year",
        translationFormula:"production_quintal * 100 kg/quintal",productForm:part.sourceCommodity,
        qualityStatus:fruit.source.qualityStatus
      });
    }
    const spice=data.plantationSpicesProduction2025Provisional;
    const spiceRecord=spice&&spice.records&&spice.records[commodityId];
    if(spiceRecord&&Number.isFinite(spiceRecord.productionTon))add({
      sourceKey:"plantationSpicesProduction2025Provisional",publisher:spice.source.publisher,title:spice.source.title,
      sourceUrl:spice.source.url,sourceLocator:spice.source.sourceLocator,referenceYear:spice.referenceYear,
      sourceValue:spiceRecord.productionTon,sourceUnit:"tonne/year",value:spiceRecord.productionTon,
      unit:"tonne/year",productForm:spiceRecord.productForm,qualityStatus:spice.source.qualityStatus
    });
    const secondary=data.secondaryCropProduction2024;
    if(secondary&&secondary.catalogMapping&&secondary.catalogMapping[commodityId]){
      const seriesKey=secondary.catalogMapping[commodityId];
      const form=secondary.productForms&&secondary.productForms[seriesKey];
      add("secondaryCropProduction2024","annual_production",secondary.unit,
        form?form.form:seriesKey,secondary.records,row=>row&&row[seriesKey],
        secondary.referenceYear,secondary.sourceStatus,secondary.runtimeUse,{
          source:secondary.sourceUrl,sourceTable:secondary.sourceTables[seriesKey],
          nationalReferenceTon:secondary.nationalTotalsTon[seriesKey],
          provinceSumAuditTon:secondary.provinceSumAuditTon[seriesKey],
          provinceCount:secondary.provinceCount,
          productFormStatus:form&&form.status,
          provinceBoundaryNote:secondary.provinceBoundaryNote||"38 current provinces listed"
        });
    }
    if(commodityId==="jagung"){
      const d=data.maizeProvincialProduction2025Provisional;
      if(d)add("maizeProvincialProduction2025Provisional","annual_production","tonne JPK-KA14/year",d.product,
        d.records,row=>row,d.referenceYear,d.status,d.runtimeUse);
    }
    const horticulture=data.horticultureNationalProduction2025;
    if(horticulture&&horticulture.provincialRecords){
      const records={};
      Object.keys(horticulture.provincialRecords).forEach(region=>{
        const value=horticulture.provincialRecords[region]&&horticulture.provincialRecords[region][commodityId];
        if(value!==undefined)records[region]=value;
      });
      add("horticultureNationalProduction2025","annual_production","quintal/year",
        (horticulture.records&&horticulture.records[commodityId]&&horticulture.records[commodityId].sourceCommodity)||commodityId,
        records,row=>row,horticulture.referenceYear,horticulture.status,
        "partial_provincial_rows_only_not_national_or_daily_supply");
    }
    const plantation=data.plantationProduction2024Partial;
    if(plantation&&plantation.commodityMap&&plantation.commodityMap[commodityId]){
      add("plantationProduction2024Partial","annual_production","thousand_tonne/year",
        plantation.commodityMap[commodityId],plantation.records,row=>row&&row[commodityId],
        plantation.referenceYear,plantation.status,plantation.runtimeUse);
    }
    const livestock=data.livestockProduction2025;
    if(livestock&&livestock.products&&livestock.records){
      Object.keys(livestock.products).forEach(productKey=>{
        const product=livestock.products[productKey];
        if(product.catalogSpeciesId!==commodityId)return;
        add("livestockProduction2025:"+productKey,"annual_product_output",product.unit,
          product.product+" ["+product.productForm+"]",livestock.records,
          row=>row&&row[productKey],livestock.referenceYear,livestock.status,livestock.runtimeUse);
      });
    }
    const livestockPopulation=data.livestockPopulation2024;
    if(livestockPopulation&&livestockPopulation.catalogMapping&&
       Object.values(livestockPopulation.catalogMapping).includes(commodityId)){
      const speciesKeys=Object.keys(livestockPopulation.species);
      const index=speciesKeys.findIndex(key=>livestockPopulation.catalogMapping[key]===commodityId);
      add("livestockPopulation2024","standing_population","head",
        livestockPopulation.species[speciesKeys[index]],livestockPopulation.records,
        row=>Array.isArray(row)?row[index]:null,livestockPopulation.referenceYear,
        livestockPopulation.status,livestockPopulation.runtimeUse);
    }
    const poultry=data.poultryPopulation2025;
    if(poultry&&poultry.catalogMapping&&Object.values(poultry.catalogMapping).includes(commodityId)){
      const speciesKeys=Object.keys(poultry.species);
      const index=speciesKeys.findIndex(key=>poultry.catalogMapping[key]===commodityId);
      add("poultryPopulation2025","standing_population","head",
        poultry.species[speciesKeys[index]],poultry.records,
        row=>Array.isArray(row)?row[index]:null,poultry.referenceYear,
        poultry.status,poultry.runtimeUse);
    }
    const aquaculture=data.aquacultureProvincialProduction2024Bps;
    if(aquaculture&&aquaculture.catalogMapping&&aquaculture.catalogMapping[commodityId]){
      const speciesKeys=Object.keys(aquaculture.species);
      const sourceSpecies=speciesKeys.find(key=>aquaculture.catalogMapping[key]===commodityId);
      const index=speciesKeys.indexOf(sourceSpecies);
      add("aquacultureProvincialProduction2024Bps","annual_aquaculture_output","tonne/year",
        aquaculture.species[sourceSpecies],aquaculture.records,
        row=>Array.isArray(row)?row[index]:null,aquaculture.referenceYear,
        aquaculture.status,aquaculture.runtimeUse);
    }
    return Object.freeze(series);
  }
  // Build a non-runtime translation preview with the existing translator. The current
  // basePrice is treated only as a legacy game anchor until its approval is recorded.
  function buildGameTranslationPreview(regionalEvidence,item,translator){
    if(!regionalEvidence||!item||!translator||
       typeof translator.translateResearchToGamePrice!=="function"||
       typeof translator.regionalFactor!=="function")return null;
    const observations=regionalEvidence.records||[];
    if(!observations.length||!(typeof regionalEvidence.nationalReference==="number"&&regionalEvidence.nationalReference>0))return null;
    const anchor=Number(item.basePrice);
    if(!(Number.isFinite(anchor)&&anchor>0))return null;
    const factors=observations.map(row=>row.regionalFactor).filter(value=>Number.isFinite(value)&&value>0);
    if(!factors.length)return null;
    const minFactor=Math.min(...factors),maxFactor=Math.max(...factors);
    const empirical={
      ok:true,status:"empirical_observed_range",commodityId:regionalEvidence.commodityId,
      floor:Math.min(...observations.map(row=>row.value)),
      ceiling:Math.max(...observations.map(row=>row.value)),
      unit:regionalEvidence.unit,marketStage:regionalEvidence.marketStage,
      geography:"Indonesia — exact provincial observations in source table",
      period:regionalEvidence.period,observationCount:observations.length,
      sourceIds:regionalEvidence.source?[regionalEvidence.source]:[]
    };
    const band=translator.translateResearchToGamePrice(empirical,{
      gameAnchorPrice:anchor,regionalFactor:1,qualityFactor:1,logisticsFactor:1,marketFactor:1,
      initialLowFactor:minFactor,initialHighFactor:maxFactor
    });
    const nationalObservation={
      commodityId:regionalEvidence.commodityId,unit:regionalEvidence.unit,
      marketStage:regionalEvidence.marketStage,period:regionalEvidence.period,
      value:regionalEvidence.nationalReference,qualityStatus:"verified"
    };
    const regionalPrices=observations.map(row=>{
      const regionalObservation={
        commodityId:regionalEvidence.commodityId,unit:regionalEvidence.unit,
        marketStage:regionalEvidence.marketStage,period:regionalEvidence.period,
        value:row.value,qualityStatus:row.qualityStatus
      };
      const regionalFactor=translator.regionalFactor(regionalObservation,nationalObservation);
      const translated=translator.translateResearchToGamePrice({
        ...empirical,floor:row.value,ceiling:row.value,observationCount:1
      },{
        gameAnchorPrice:anchor,regionalFactor,qualityFactor:1,logisticsFactor:1,marketFactor:1,
        initialLowFactor:1,initialHighFactor:1
      });
      return Object.freeze({
        region:row.region,researchPrice:row.value,unit:row.unit,period:row.period,
        marketStage:row.marketStage,regionalFactor,
        translatedGameInitialPrice:translated.initialPrice,
        sourceStatus:row.evidenceStatus,
        causalAttributionStatus:row.causalAttributionStatus
      });
    });
    const derivedRegionalPrices=(regionalEvidence.fallbackRecords||[]).map(row=>{
      const reference=regionalPrices.find(item=>item.region===row.referenceProvince);
      if(!reference)return Object.freeze({region:row.region,sourceStatus:row.evidenceStatus,
        translatedGameInitialPrice:null,blockingReason:"nearest-region reference is not present in verified observations"});
      const markupFactor=1+(Number(row.markupAppliedPct)||0)/100;
      const regionalFactor=reference.regionalFactor*markupFactor;
      const translated=translator.translateResearchToGamePrice(empirical,{
        gameAnchorPrice:anchor,regionalFactor,qualityFactor:1,logisticsFactor:1,marketFactor:1,
        initialLowFactor:1,initialHighFactor:1
      });
      return Object.freeze({region:row.region,researchPrice:row.value,unit:row.unit,period:row.period,
        marketStage:row.marketStage,referenceProvince:row.referenceProvince,
        regionalFactor,translatedGameInitialPrice:translated.initialPrice,
        markupAppliedPct:row.markupAppliedPct,markupCapPct:row.markupCapPct,
        sourceStatus:row.evidenceStatus,qualityStatus:"derived",
        causalAttributionStatus:row.causalAttributionStatus});
    });
    return Object.freeze({
      status:"translated_preview_pending_game_anchor_approval",
      runtimePriceApplied:false,
      gameAnchorStatus:"legacy_game_anchor_requires_independent_review",
      gameAnchorPrice:band.gameAnchorPrice,initialGamePrice:band.initialPrice,
      gameFloor:band.floor,gameCeiling:band.ceiling,unit:regionalEvidence.unit,
      marketStage:regionalEvidence.marketStage,period:regionalEvidence.period,
      empiricalRange:Object.freeze({floor:empirical.floor,ceiling:empirical.ceiling,unit:empirical.unit,
        observationCount:empirical.observationCount,sourceIds:Object.freeze(empirical.sourceIds.slice())}),
      regionalFactorRange:Object.freeze({min:minFactor,max:maxFactor}),
      regionalPrices:Object.freeze(regionalPrices),derivedRegionalPrices:Object.freeze(derivedRegionalPrices),
      regionalCoverageCount:regionalPrices.length+derivedRegionalPrices.length,
      translation:band.translation,
      boundsMethod:"game_anchor_scaled_by_observed_regional_min_max_ratio",
      empiricalValuesCopiedAsGamePrice:false,
      causalAttributionStatus:"regional_price_difference_is_observed_combined_outcome"
    });
  }
  const defaultEvidence=Object.freeze({status:"butuh_riset_lanjutan",sourceKeys:[],unit:null,marketStage:null,period:null,note:"Belum ada observasi empiris yang lolos kontrak komoditas, satuan, tahap pasar, wilayah dan periode untuk item ini."});
  function buildUtpCostScalePreview(item,record,dataset){
    if(!item||!record||!dataset||!String(record.denominator||"").toLowerCase().includes("per hectare"))return null;
    const areaM2=Number(item.areaM2),costHa=Number(record.productionCostRp);
    const yieldHa=Number(record.productivity&&record.productivity.equivalentKgPerHa);
    if(!Number.isFinite(areaM2)||areaM2<=0||!Number.isFinite(costHa)||costHa<=0||
       !Number.isFinite(yieldHa)||yieldHa<=0)return null;
    const scale=areaM2/10000,round=n=>Number(n.toFixed(6));
    const componentCosts=record.costComponentsRp&&typeof record.costComponentsRp==="object"
      ?Object.freeze(Object.fromEntries(Object.entries(record.costComponentsRp).map(([key,value])=>[key,value===null?null:round(Number(value)*scale)]))):null;
    const sourceComponentSum=Number.isFinite(record.costComponentsSumRp)?record.costComponentsSumRp:null;
    const componentDifference=Number.isFinite(record.costComponentsDifferenceFromReportedCostRp)
      ?record.costComponentsDifferenceFromReportedCostRp:null;
    const sourceCostPerKg=Number.isFinite(record.costRpPerKg)?record.costRpPerKg:null;
    const aggregateRatio=costHa/yieldHa;
    const costComponentsRpPerKg=record.costComponentsRp&&typeof record.costComponentsRp==="object"
      ?Object.freeze(Object.fromEntries(Object.entries(record.costComponentsRp).map(([key,value])=>[key,value===null?null:round(Number(value)/yieldHa)]))):null;
    const costComponentSharesPct=record.costComponentsRp&&typeof record.costComponentsRp==="object"
      ?Object.freeze(Object.fromEntries(Object.entries(record.costComponentsRp).map(([key,value])=>[key,value===null?null:round(Number(value)/costHa*100)]))):null;
    const costComponentShareSumPct=costComponentSharesPct
      ?Object.values(costComponentSharesPct).reduce((sum,value)=>sum+(value===null?0:value),0):null;
    const componentCostPerKg=Number.isFinite(sourceComponentSum)?round(sourceComponentSum/yieldHa):null;
    const formGate=String(record.runtimeMappingStatus||"").includes("quality_gate")||
      String(record.runtimeMappingStatus||"").includes("form_grade_gate")||
      String(record.runtimeMappingStatus||"").includes("cultivar_gate")||
      String(record.runtimeMappingStatus||"").includes("moisture")?"product_form_or_quality_review_required":"product_form_review_required";
    return Object.freeze({
      status:"research_cost_normalized_to_existing_game_area_preview",
      source:{publisher:dataset.publisher,title:dataset.title,url:dataset.sourceUrl,sourceRecordId:dataset.sourceRecordId||null,sourceClaimId:record.sourceClaimId||null,period:dataset.period,
        geography:dataset.geography,unitType:dataset.unitType,table:record.table,printedPage:record.printedPage,
        productForm:record.productForm,denominator:record.denominator},
      gameAreaM2:areaM2,sourceAreaM2:10000,areaScaleFactor:scale,
      sourceProductionCostPerHaRp:costHa,
      normalizedProductionCostPerGameAreaRp:round(costHa*scale),
      sourceYieldKgPerHa:yieldHa,
      normalizedYieldKgPerGameArea:round(yieldHa*scale),
      currentGameYieldQty:Number.isFinite(Number(item.yieldQty))?Number(item.yieldQty):null,
      currentGameYieldUnit:item.yieldUnit||null,
      yieldDifferenceVsCurrentGameModel:Number.isFinite(Number(item.yieldQty))?round(yieldHa*scale-Number(item.yieldQty)):null,
      publishedCostRpPerKg:sourceCostPerKg,
      aggregateCostToYieldRatioRpPerKg:round(aggregateRatio),
      costPerKgReconciliation:Object.freeze({
        publishedCostRpPerKg:sourceCostPerKg,aggregateCostToYieldRatioRpPerKg:round(aggregateRatio),
        differenceRpPerKg:sourceCostPerKg===null?null:round(aggregateRatio-sourceCostPerKg),
        status:sourceCostPerKg===null?"published_cost_per_kg_unavailable":"different_statistical_aggregates_preserved_not_reconciled"
      }),
      costComponentsPerGameAreaRp:componentCosts,
      costComponentsRpPerKg,
      costComponentSharesPct,
      costComponentShareSumPct,
      sourceCostComponentsSumRp:sourceComponentSum,
      sourceCostComponentsDifferenceFromReportedCostRp:componentDifference,
      sourceCostComponentsSumRpPerKg:componentCostPerKg,
      componentCostPerKgVsAggregateRatioDifferenceRp:componentCostPerKg===null?null:round(componentCostPerKg-aggregateRatio),
      componentCostPerKgMethod:"each published component cost per hectare divided by the same source's physical yield kg per hectare; not an independently observed HPP",
      productFormGate:formGate,
      translationMethod:"BPS per-hectare cost and yield scaled by existing game areaM2 / 10000; no game-balance multiplier",
      runtimeCostApplied:false,gameCostParameterApproved:false,hppEligible:false,
      sourceObservationMutated:false,
      note:"Ini normalisasi satuan biaya dan produktivitas ke luas modul game, bukan HPP final atau biaya game yang disetujui. Biaya terimputasi yang belum dihitung BPS, product-form/grade, biaya hilir, dan kelengkapan komponen tetap harus diperiksa. costRpPerKg terbitan tidak diganti oleh rasio biaya agregat/yield agregat."
    });
  }

  function buildUtlOilPalmCostTranslationPreview(dataset){
    const record=dataset&&dataset.reported,components=dataset&&dataset.costComponentsThousandRp;
    const yieldKg=Number(record&&record.productivityKgPer100Trees);
    const reportedCostThousand=Number(record&&record.productionCostThousandRp);
    if(!record||!components||!Number.isFinite(yieldKg)||yieldKg<=0||
       !Number.isFinite(reportedCostThousand)||reportedCostThousand<=0)return null;
    const round=n=>Number(n.toFixed(6));
    const componentRp=Object.freeze(Object.fromEntries(Object.entries(components).map(([key,value])=>[key,value===null?null:round(Number(value)*1000)])));
    const componentRpPerKg=Object.freeze(Object.fromEntries(Object.entries(components).map(([key,value])=>[key,round(Number(value)*1000/yieldKg)])));
    const componentSharesPct=Object.freeze(Object.fromEntries(Object.entries(components).map(([key,value])=>[key,round(Number(value)/reportedCostThousand*100)])));
    const componentShareSumPct=Object.values(componentSharesPct).reduce((sum,value)=>sum+value,0);
    const reportedCostRp=round(reportedCostThousand*1000);
    const componentTotalThousand=Number(dataset.derivedAudit&&dataset.derivedAudit.costComponentSumThousandRp);
    const componentSumRp=Number.isFinite(componentTotalThousand)?round(componentTotalThousand*1000):null;
    const aggregateCostPerKgRp=round(reportedCostRp/yieldKg);
    const publishedCostPerKgRp=Number.isFinite(Number(record.costThousandRpPerKg))?round(Number(record.costThousandRpPerKg)*1000):null;
    const componentSumPerKgRp=componentSumRp===null?null:round(componentSumRp/yieldKg);
    return Object.freeze({
      status:"research_cost_normalized_from_utl_per_100_trees_to_liveweight_kg",
      source:{publisher:dataset.source&&dataset.source.publisher,title:dataset.source&&dataset.source.title,
        url:dataset.source&&(dataset.source.officialPublisherPageUrl||dataset.source.url),table:dataset.source&&dataset.source.table,
        printedPage:dataset.source&&dataset.source.printedPage,period:dataset.referencePeriod,
        geography:dataset.geography,unitType:dataset.unitType,denominator:dataset.denominator},
      originalDenominator:dataset.denominator,sourceYieldKgPer100Trees:yieldKg,
      sourceProductionCostThousandRp:reportedCostThousand,sourceProductionCostRp:reportedCostRp,
      costComponentsRp:componentRp,costComponentsRpPerKg:componentRpPerKg,costComponentSharesPct:componentSharesPct,
      costComponentShareSumPct:round(componentShareSumPct),
      sourceCostComponentSumThousandRp:componentTotalThousand,sourceCostComponentSumRp:componentSumRp,
      sourceCostComponentDifferenceFromReportedCostRp:componentSumRp===null?null:round(componentSumRp-reportedCostRp),
      componentSumCostPerKgRp:componentSumPerKgRp,aggregateCostToYieldRatioRpPerKg:aggregateCostPerKgRp,
      publishedCostRpPerKg:publishedCostPerKgRp,
      publishedCostVsAggregateRatioDifferenceRpPerKg:publishedCostPerKgRp===null?null:round(aggregateCostPerKgRp-publishedCostPerKgRp),
      componentSumVsAggregateRatioDifferenceRpPerKg:componentSumPerKgRp===null?null:round(componentSumPerKgRp-aggregateCostPerKgRp),
      productionMinusCostThousandRp:dataset.derivedAudit&&dataset.derivedAudit.productionMinusPublishedCostThousandRp,
      publishedIncomeMinusProductionLessCostThousandRp:dataset.derivedAudit&&dataset.derivedAudit.publishedIncomeMinusProductionMinusCostThousandRp,
      runtimeCostApplied:false,gameCostParameterApproved:false,hppEligible:false,sourceObservationMutated:false,
      note:"Per kg adalah hasil pembagian biaya per 100 pohon dengan produktivitas kg per 100 pohon pada sumber yang sama. Bukan HPP final; biaya hilir, imputasi yang belum diestimasi, dan kelengkapan komponen tetap harus diperiksa. Ketidaksesuaian total biaya, jumlah komponen, biaya/kg terbitan, dan pendapatan dipertahankan."
    });
  }

  // Kementan annual province prices: normalize only within the same table, year and market stage.
  function buildKementanLivestockPriceTranslationPreview(data,commodityId){
    const dataset=data&&data.livestockPrices2024;
    const bundle=dataset&&dataset.provincialTableBundle;
    const tables=bundle&&Array.isArray(bundle.tables)?bundle.tables:[];
    const relevant=tables.filter(table=>table.commodityId===commodityId);
    if(!relevant.length)return null;
    const round=n=>Number(n.toFixed(8));
    const series=relevant.map(table=>{
      const years=dataset.period&&dataset.period.years||[2020,2021,2022,2023,2024];
      const nationalValues=table.national&&table.national.values||{};
      const regionalRows=table.rows.map(row=>{
        const valuesByYear=Object.fromEntries(years.map(year=>[String(year),Object.prototype.hasOwnProperty.call(row.values,String(year))?row.values[String(year)]:null]));
        const factorByYear=Object.fromEntries(years.map(year=>{const national=nationalValues[String(year)],value=row.values[String(year)];return [String(year),Number.isFinite(value)&&Number.isFinite(national)&&national>0?round(value/national):null];}));
        return Object.freeze({province:row.province,valuesByYear:Object.freeze(valuesByYear),regionalFactorByYear:Object.freeze(factorByYear)});
      });
      const year2024=String(years[years.length-1]);
      const observed=regionalRows.map(row=>row.valuesByYear[year2024]).filter(Number.isFinite);
      return Object.freeze({table:table.table,printedPage:table.printedPage,commodityId:table.commodityId,productForm:table.productForm,marketStage:table.marketStage,unit:table.unit,originalDenominator:table.unit==="IDR/kgBH"?"per kilogram live body weight":"per kilogram product",years:Object.freeze(years.slice()),nationalSeries:Object.freeze(Object.assign({},nationalValues)),nationalReference2024:nationalValues[year2024]??null,provinceObservationCount2024:observed.length,sourceProvinceCoverage:regionalRows.length,minimumProvinceValue2024:observed.length?Math.min(...observed):null,maximumProvinceValue2024:observed.length?Math.max(...observed):null,regionalRows:Object.freeze(regionalRows),regionalFactorDefinition:"province annual average divided by national annual average from the same table and same year",status:"historical_same_stage_regional_factor_preview"});
    });
    return Object.freeze({status:"historical_producer_consumer_series_translated_to_same_year_regional_factors",source:Object.freeze(Object.assign({},bundle.source||{})),period:Object.freeze(Object.assign({},bundle.period||{})),sourceAttributionConflict:bundle.sourceAttributionConflict||null,producerDefinition:bundle.producerDefinition||null,consumerDefinition:bundle.consumerDefinition||null,series:Object.freeze(series),producerSeriesCount:series.filter(row=>row.marketStage.startsWith("producer")).length,consumerSeriesCount:series.filter(row=>row.marketStage.startsWith("consumer")).length,crossStageMarginCalculated:false,crossStageComparability:"not_calculated_liveweight_vs_meat_yield_and_processing_loss_not_supplied",runtimePriceApplied:false,gamePriceParameterApproved:false,translationReady:false,runtimeEligible:false,sourceObservationMutated:false});
  }
  // Kementan Pusdatin national monthly series; preserve source units and never derive regional factors.
  // Kementan Pusdatin 2025 national monthly producer prices. Preserve native units;
  // local summaries are audit statistics, never regional factors or game-price bounds.
  function buildKementanPusdatinLivestockPricePreview(data,commodityId){
    const dataset=data&&data.kementanPusdatinLivestockProducerPrices2025;
    if(!dataset||!Array.isArray(dataset.records)||!Array.isArray(dataset.periods))return null;
    const mapping={ayam_broiler:"ayam_pedaging",telur_ayam_ras:"ayam_petelur"};
    const selected=dataset.records.filter(record=>commodityId==null||mapping[record.key]===commodityId);
    if(commodityId!=null&&!selected.length)return null;
    const round=n=>Number(n.toFixed(8));
    const records=selected.map(record=>{
      const values=Array.isArray(record.values)?record.values:[];
      const monthlyObservations=dataset.periods.map((period,index)=>Object.freeze({
        period,value:Number.isFinite(values[index])?values[index]:null,unit:record.unit
      }));
      const observed=monthlyObservations.filter(row=>Number.isFinite(row.value)&&row.value>0);
      const minimum=observed.length?observed.reduce((a,b)=>b.value<a.value?b:a):null;
      const maximum=observed.length?observed.reduce((a,b)=>b.value>a.value?b:a):null;
      const arithmeticMean=observed.length?round(observed.reduce((sum,row)=>sum+row.value,0)/observed.length):null;
      const monthToMonthChanges=monthlyObservations.map((row,index)=>{
        const previous=index?monthlyObservations[index-1]:null;
        return Object.freeze({period:row.period,changePct:previous&&Number.isFinite(previous.value)&&previous.value>0&&Number.isFinite(row.value)
          ?round((row.value/previous.value-1)*100):null});
      });
      const last=monthlyObservations[monthlyObservations.length-1];
      const previous=monthlyObservations[monthlyObservations.length-2];
      const baseline=record.baseline||null;
      return Object.freeze({
        recordKey:record.key,commodityLabel:record.label,mappedCommodityId:mapping[record.key]||null,
        mappingStatus:mapping[record.key]?"exact_catalog_species_and_market_stage":"unmapped_source_record_preserved",
        productForm:record.stage==="producer_live_animal"?"live_animal_form_unspecified":"eggs",
        sourceUnit:record.unit,marketStage:record.stage,geography:"Indonesia_national",
        baseline:baseline?Object.freeze(Object.assign({},baseline)):null,
        monthlyObservations:Object.freeze(monthlyObservations),
        derivedAudit:Object.freeze({
          observedMonthCount:observed.length,expectedMonthCount:dataset.periods.length,
          arithmeticMeanOfObservedMonths:arithmeticMean,meanIsNotPublishedAnnualAverage:true,
          minimum:minimum?Object.freeze({period:minimum.period,value:minimum.value}):null,
          maximum:maximum?Object.freeze({period:maximum.period,value:maximum.value}):null,
          lastMonthVsPreviousMonthPct:last&&previous&&Number.isFinite(last.value)&&Number.isFinite(previous.value)&&previous.value>0
            ?round((last.value/previous.value-1)*100):null,
          lastMonthVsBaselinePct:last&&baseline&&Number.isFinite(last.value)&&Number.isFinite(baseline.value)&&baseline.value>0
            ?round((last.value/baseline.value-1)*100):null,
          changes:Object.freeze(monthToMonthChanges)
        }),
        source:Object.freeze(Object.assign({},dataset.source)),
        translationUse:mapping[record.key]===commodityId&&commodityId!=null
          ?"national_same_stage_observation_only":"source_only_unmapped_no_inference",
        runtimeEligible:false,gameParameterApproved:false,regionalFactorCalculated:false,
        unitConversionApplied:false,sourceObservationMutated:false
      });
    });
    return Object.freeze({status:"research_only_national_monthly_producer_price_preview",
      commodityId:commodityId||null,source:Object.freeze(Object.assign({},dataset.source)),
      periods:Object.freeze(dataset.periods.slice()),records:Object.freeze(records),
      sourceRecordCount:records.length,nationalSeriesOnly:true,regionalFactorsCalculated:false,
      annualMeanIsOfficial:false,priceBoundsDerived:false,unitConversionsApplied:false,
      runtimePriceApplied:false,gameParameterApproved:false,runtimeEligible:false});
  }
  // Normalize exact BPS UTP per-head livestock observations using the existing denominator helper.
  // Only exact species/form mappings are included; source-period head averages are not per-cycle HPP.
  function buildUtpLivestockCostPerHeadPreview(data,commodityId,unitEconomics){
    const dataset=data&&data.livestockBenchmarksUtp2024;
    const records=dataset&&dataset.records||{};
    const mapping={sapi_potong:"beefCattlePerHead",sapi_perah:"dairyCattlePerHead",kambing:"meatGoatPerHead",domba:"meatSheepPerHead",ayam_pedaging:"broilerPer5000Heads"};
    const recordKey=mapping[commodityId];
    const record=recordKey?records[recordKey]:null;
    if(!record||!record.denominator||!record.reported||!record.costComponentsThousandRp||
       !unitEconomics||typeof unitEconomics.previewPublishedCostPerDenominatorHead!=="function")return null;
    const denominatorHeads=Number(record.denominatorHeads||1);
    if(!Number.isFinite(denominatorHeads)||denominatorHeads<=0)return null;
    const values={productionValue:record.reported.productionValueThousandRp,productionCost:record.reported.productionCostThousandRp,
      publishedIncome:record.reported.publishedIncomeThousandRp,feedCost:record.reported.feedCostThousandRp};
    const normalized=unitEconomics.previewPublishedCostPerDenominatorHead({sourceId:"BPS-LIVESTOCK-IN-FIGURES-2025-UTP-"+recordKey.toUpperCase(),
      sourceLocator:record.table,referencePeriod:dataset.referencePeriod,denominator:record.denominator,denominatorHeads,
      sourceMoneyUnit:"thousand IDR",values});
    const round=n=>Number(n.toFixed(6));
    const components=Object.freeze(Object.fromEntries(Object.entries(record.costComponentsThousandRp).map(([key,value])=>[key,round(value*1000)])));
    const componentsPerHead=Object.freeze(Object.fromEntries(Object.entries(components).map(([key,value])=>[key,round(value/denominatorHeads)])));
    const reportedCostRp=normalized.perDenominatorHeadRp.productionCost;
    const componentSumThousand=Number(record.derived&&record.derived.costComponentSumThousandRp);
    const componentSumRp=Number.isFinite(componentSumThousand)?round(componentSumThousand*1000):null;
    const componentDifferenceRp=Number.isFinite(Number(record.derived&&record.derived.costComponentSumMinusPublishedCostThousandRp))?round(Number(record.derived.costComponentSumMinusPublishedCostThousandRp)*1000):null;
    const componentSumPerHeadRp=componentSumRp===null?null:round(componentSumRp/denominatorHeads);
    const componentDifferencePerHeadRp=componentDifferenceRp===null?null:round(componentDifferenceRp/denominatorHeads);
    const shares=Object.freeze(Object.fromEntries(Object.entries(components).map(([key,value])=>[key,reportedCostRp>0?round(value/reportedCostRp*100):null])));
    return Object.freeze({status:"research_utp_livestock_cost_normalized_per_head",source:Object.freeze(Object.assign({},dataset.source||{})),
      sourceKey:"livestockBenchmarksUtp2024",sourceRecordKey:recordKey,commodityId,productForm:record.commodity,sourceLocator:record.table,
      referencePeriod:dataset.referencePeriod,denominator:record.denominator,denominatorHeads,sourceVerificationStatus:dataset.source.qualityStatus,
      reported:normalized,reportedProductionCostRpPerHead:reportedCostRp,costComponentsRpPerHead:componentsPerHead,
      sourceCostComponentSumThousandRp:componentSumThousand,sourceCostComponentSumRp:componentSumRp,
      sourceCostComponentDifferenceFromReportedCostRp:componentDifferenceRp,costComponentSumRpPerHead:componentSumPerHeadRp,costComponentDifferenceFromReportedCostRpPerHead:componentDifferencePerHeadRp,costComponentSharesPct:shares,
      costComponentShareSumPct:round(Object.values(shares).reduce((sum,value)=>sum+(value===null?0:value),0)),
      sourceDerivedAudit:Object.freeze(Object.assign({},record.derived||{})),runtimeCostApplied:false,hppEligible:false,
      perCycleCostEligible:false,physicalOutputDenominatorAvailable:false,gameParameterApproved:false,sourceObservationMutated:false});
  }
  function buildAnnualProductionEvidenceTranslation(data,commodityId){
    const rows=[];
    const add=(record)=>{
      if(!record||typeof record.value!=="number"||!Number.isFinite(record.value)||record.value<0)return;
      rows.push(Object.freeze({
        commodityId,sourceKey:record.sourceKey,sourceId:record.sourceId||null,
        publisher:record.publisher||null,title:record.title||null,sourceUrl:record.sourceUrl||null,
        sourceLocator:record.sourceLocator||null,referenceYear:record.referenceYear,
        sourceValue:record.sourceValue===undefined?record.value:record.sourceValue,
        sourceUnit:record.sourceUnit||record.unit,translatedValue:record.value,
        translatedUnit:record.translatedUnit||record.unit,
        translationFormula:record.translationFormula||"identity_unit_preserving",
        productForm:record.productForm||null,geography:record.geography||"Indonesia",
        qualityStatus:record.qualityStatus||"source_status_not_specified",
        evidenceClass:"derived_from_source",status:"annual_output_reference_only",
        runtimeEligible:false,dailySupplyDerived:false,physicalFarmYieldDerived:false
      }));
    };
    const horticulture=data.horticultureNationalProduction2025;
    const h=horticulture&&horticulture.records&&horticulture.records[commodityId];
    if(h&&Number.isFinite(h.productionKg))add({sourceKey:"horticultureNationalProduction2025",publisher:horticulture.source.publisher,title:horticulture.source.title,sourceUrl:horticulture.source.url,referenceYear:horticulture.referenceYear,sourceValue:h.productionQuintal,sourceUnit:"quintal/year",value:h.productionKg,unit:"kg/year",translatedUnit:"kg/year",translationFormula:"production_quintal * 100 kg/quintal",productForm:h.sourceCommodity,qualityStatus:horticulture.source.qualityStatus});
    const secondary=data.secondaryCropProduction2024;
    const secondaryValue=secondary&&secondary.nationalTotalsTon&&secondary.nationalTotalsTon[commodityId];
    if(Number.isFinite(secondaryValue))add({sourceKey:"secondaryCropProduction2024",publisher:"Kementerian Pertanian Pusdatin / BPS",title:secondary.title,sourceUrl:secondary.sourceUrl,sourceLocator:secondary.sourceTables[commodityId],referenceYear:2024,sourceValue:secondaryValue,sourceUnit:"tonne/year",value:secondaryValue,unit:"tonne/year",productForm:secondary.productForms[commodityId]?.form,qualityStatus:"official_national_annual_production"});
    const plantation=data.plantationProduction2024Partial;
    const plantationValue=plantation&&plantation.nationalTotalsThousandTon&&plantation.nationalTotalsThousandTon[commodityId];
    if(Number.isFinite(plantationValue))add({sourceKey:"plantationProduction2024Partial",publisher:plantation.source.publisher,title:plantation.source.title,sourceUrl:plantation.source.url,sourceLocator:"National total; 38-province table",referenceYear:2024,sourceValue:plantationValue,sourceUnit:"thousand_tonne/year",value:plantationValue*1000,unit:"tonne/year",translatedUnit:"tonne/year",translationFormula:"thousand_tonne * 1000",productForm:plantation.commodityMap[commodityId],qualityStatus:plantation.source.qualityStatus});
    if(commodityId==="padi"){
      const p=data.riceNationalFoodDemand;
      const v=p&&p.production;
      if(v&&Number.isFinite(v.paddyProductionGkgTon))add({sourceKey:"riceNationalFoodDemand",publisher:"Badan Pusat Statistik",title:p.sources.production.title,sourceUrl:p.sources.production.url,sourceLocator:"National final 2024 production; source abstract",referenceYear:2024,sourceValue:v.paddyProductionGkgTon,sourceUnit:"tonne GKG/year",value:v.paddyProductionGkgTon,unit:"tonne GKG/year",productForm:"gabah kering giling (GKG)",qualityStatus:"official_statistic_final"});
    }
    if(commodityId==="jagung"){
      const m=data.maizeProduction2025;
      if(m&&Number.isFinite(m.productionAt14MoistureTon))add({sourceKey:"maizeProduction2025",publisher:m.source.publisher,title:m.source.title,sourceUrl:m.source.url,referenceYear:2025,sourceValue:m.productionAt14MoistureTon,sourceUnit:"tonne/year at 14% moisture",value:m.productionAt14MoistureTon,unit:"tonne/year at 14% moisture",productForm:"jagung pipilan kering KA 14%",qualityStatus:m.source.qualityStatus});
    }
    const livestock=data.livestockProduction2025;
    if(livestock&&livestock.products&&livestock.nationalTotalsTon){
      for(const [productKey,product] of Object.entries(livestock.products)){
        if(product.catalogSpeciesId!==commodityId)continue;
        const value=livestock.nationalTotalsTon[productKey];
        if(Number.isFinite(value))add({sourceKey:"livestockProduction2025",publisher:product.source.publisher,title:product.source.title,sourceUrl:product.source.url,sourceLocator:product.source.title+"; national total",referenceYear:2025,sourceValue:value,sourceUnit:"tonne/year",value,unit:"tonne/year",productForm:product.productForm,qualityStatus:product.source.qualityStatus});
      }
    }
    const aquaculture=data.aquacultureProduction2024Validated;
    const aquaValue=aquaculture&&aquaculture.nationalTotalsTon&&aquaculture.catalogMapping&&aquaculture.catalogMapping[commodityId]
      ?aquaculture.nationalTotalsTon[commodityId]:null;
    if(Number.isFinite(aquaValue))add({sourceKey:"aquacultureProduction2024Validated",publisher:aquaculture.source.publisher,title:aquaculture.source.title,sourceUrl:aquaculture.source.url,sourceLocator:aquaculture.source.sourceLocator,referenceYear:2024,sourceValue:aquaValue,sourceUnit:"tonne/year",value:aquaValue,unit:"tonne/year",productForm:"aquaculture grow-out output",qualityStatus:aquaculture.source.qualityStatus});
    return Object.freeze(rows);
  }


  // Translate study-specific broiler/BSF evidence into comparable unit-economics previews.
  // This is a derived research view, not a game parameter, recipe or runtime quote.
  function buildBroilerAcademicTranslationPreview(evidence,unitEconomics,utilityBenchmark,staffApi){
    if(!evidence||!unitEconomics||typeof unitEconomics.previewPublishedCostPerDenominatorHead!=="function")return null;
    const sragenPerBird=evidence.sragen.map(farm=>{
      const unit=unitEconomics.previewPublishedCostPerDenominatorHead({
        sourceId:"ACADEMIC-BROILER-SRAGEN-2025-JIPT-13-2",
        sourceLocator:"Table 2; "+farm.farm+"; per bird per cycle",
        referencePeriod:"2024-01/2024-03",denominator:"per bird per production cycle",
        denominatorHeads:1,sourceMoneyUnit:"IDR",
        values:{productionValue:farm.revenueRpPerBird,productionCost:farm.totalCostRpPerBird,publishedIncome:farm.publishedNetIncomeRpPerBird,fixedCost:farm.fixedCostRpPerBird,variableCost:farm.variableCostRpPerBird}
      });
      return Object.freeze({farm:farm.farm,production:unit,componentSumRpPerBird:farm.componentSumRpPerBird??null,componentTotalDifferenceRpPerBird:farm.componentTotalDifferenceRpPerBird??null});
    });
    const westSumatraPerKg=evidence.westSumatra.cases.map(row=>{
      const derivedProfit=row.revenueRpPerCycle-row.totalCostRpPerCycle;
      const totalCostRpPerKg=row.totalCostRpPerCycle/row.liveweightKgPerCycle;
      const costCompositionSharesPct=Object.freeze({
        feed:row.feedSharePct,doc:row.docSharePct,electricity:row.electricitySharePct,
        labor:row.laborSharePct,depreciation:row.depreciationSharePct
      });
      const costShareSumPct=Object.values(costCompositionSharesPct).reduce((sum,value)=>sum+value,0);
      const costCompositionPerKg=Object.freeze(Object.fromEntries(
        Object.entries(costCompositionSharesPct).map(([key,sharePct])=>[key,totalCostRpPerKg*sharePct/100])
      ));
      return Object.freeze({
        caseId:row.caseId,housing:row.housing,scale:row.scale,
        liveweightKgPerCycle:row.liveweightKgPerCycle,
        revenueRpPerKg:row.revenueRpPerCycle/row.liveweightKgPerCycle,
        variableCostRpPerKg:row.variableCostRpPerCycle/row.liveweightKgPerCycle,
        depreciationRpPerKg:row.depreciationRpPerCycle/row.liveweightKgPerCycle,
        totalCostRpPerKg,
        costCompositionBasis:"published_cost_composition_percent_of_total_cycle_cost",
        costCompositionSharesPct,costCompositionPerKg,costShareSumPct,costShareDeltaPct:costShareSumPct-100,
        costPerKgExcludesFinanceCosts:true,
        calculatedProfitRpPerCycle:derivedProfit,publishedGrossProfitRpPerCycle:row.publishedGrossProfitRpPerCycle,
        grossProfitDifferenceRpPerCycle:row.publishedGrossProfitRpPerCycle-derivedProfit,
        bepPriceRpPerKg:row.bepPriceRpPerKg,capitalPerBirdPublishedRp:row.capitalPerBirdPublishedRp,
        runtimeEligible:false
      });
    });
    const bsf=evidence.bsfBusinessCases.map(row=>{
      if(row.caseId==="UPI_JEMBER_POULTRY_FEED"){
        const grossSpreadRpPerKg=row.sellingPriceRpPerKg-row.hppRpPerKg;
        const annualOutputKg=row.actualOutputKgPerDay*row.workingDaysPerYear;
        const annualRunRate=Object.freeze({
          basis:"reported_daily_output_x_reported_working_days",
          outputKg:annualOutputKg,
          revenueRp:annualOutputKg*row.sellingPriceRpPerKg,
          productionCostAtReportedHppRp:annualOutputKg*row.hppRpPerKg,
          grossSpreadRp:annualOutputKg*grossSpreadRpPerKg,
          grossMarginOnSalesPct:grossSpreadRpPerKg/row.sellingPriceRpPerKg*100,
          outputMatchesPublishedAnnualOutput:annualOutputKg===row.annualOutputDerivedKg
        });
        const productionInputIntensity=Object.freeze({
          reportedMaggotKgPerYear:row.maggotUseKgPerYear,
          reportedFeedOutputKgPerYear:annualOutputKg,
          maggotKgPerKgFeedOutput:row.maggotUseKgPerYear/annualOutputKg,
          maggotMassBasis:row.maggotMassBasis,
          formulationRatiosAvailable:false,
          nutrientSpecificationAvailable:false,
          recipeEligible:false
        });
        const laborHoursPerDay=row.workers*row.reportedWorkHoursPerDay;
        const laborHoursPerYear=laborHoursPerDay*row.workingDaysPerYear;
        const jemberWage2027=staffApi&&typeof staffApi.minimumWageBenchmark==="function"
          ?staffApi.minimumWageBenchmark("kabupaten_jember",2027):null;
        const laborIntensity=Object.freeze({
          sourceBasis:"UPI Jember case; reported workers × reported hours per worker/day × reported operating days",
          reportedWorkers:row.workers,
          reportedHoursPerWorkerPerDay:row.reportedWorkHoursPerDay,
          reportedWorkingDaysPerYear:row.workingDaysPerYear,
          reportedBatchesPerDay:row.batchesPerDay,
          totalLaborHoursPerDay:Number(laborHoursPerDay.toFixed(8)),
          laborHoursPerBatch:Number((laborHoursPerDay/row.batchesPerDay).toFixed(8)),
          totalLaborHoursPerYear:Number(laborHoursPerYear.toFixed(8)),
          laborHoursPerKgFeed:Number((laborHoursPerYear/annualOutputKg).toFixed(8)),
          annualOutputKg,
          wageBenchmark2027:jemberWage2027,
          conditionalMonthlyWageReferences:jemberWage2027?Object.freeze({
            microSmallAgreementFloorPerWorkerRp:Number((jemberWage2027.amountRp*0.5).toFixed(2)),
            nonMicroSmallUmkPerWorkerRp:jemberWage2027.amountRp,
            mediumLargeSectoralStatus:"UMSK/sectoral mapping not supplied for Jember; do not auto-select UMK alone"
          }):null,
          wageCostRpPerKg:null,
          wageCostStatus:jemberWage2027?"blocked_worker_contract_hours_and_business_scale_not_reported":"regional_wage_benchmark_missing",
          blockingReasons:Object.freeze([
            "study does not identify legal enterprise scale or worker employment classification",
            "monthly/weekly contract hours and wage-payment basis are not reported sufficiently to convert the study daily hours into a statutory monthly wage",
            "employer payroll contribution inputs and applicable risk class are not reported",
            "medium/large enterprise sectoral wage mapping for the locality is not established"
          ]),
          runtimeEligible:false,
          gameParameterApproved:false
        });
        return Object.freeze({...row,grossSpreadRpPerKg,laborIntensity,
          markupOnCostPct:(row.sellingPriceRpPerKg/row.hppRpPerKg-1)*100,
          grossMarginOnSalesPct:grossSpreadRpPerKg/row.sellingPriceRpPerKg*100,
          annualRunRate,productionInputIntensity,financialModel:row.financialModel||null,
          runtimeEligible:false,recipeEligible:false,gameParameterApproved:false});
      }
      if(row.caseId==="ANNUR_GENERIC_LIVESTOCK_AQUACULTURE_PELLET"){
        const costPerKg=row.totalCostRpPerRun/row.productionRunKg,revenuePerKg=row.revenueRpPerRun/row.productionRunKg;
        const fixedPerKg=row.fixedCostRpPerRun/row.productionRunKg,variablePerKg=row.variableCostRpPerRun/row.productionRunKg;
        const fixedBreakdownPerKg=Object.freeze({
          electricity:row.fixedCostBreakdown.electricityRp/row.productionRunKg,
          labor:row.fixedCostBreakdown.laborRp/row.productionRunKg,
          depreciation:row.fixedCostBreakdown.depreciationRp/row.productionRunKg
        });
        const variableBreakdownPerKg=Object.freeze({
          substrate:row.variableCostBreakdown.substrate.costRp/row.productionRunKg,
          riceBran:row.variableCostBreakdown.riceBran.costRp/row.productionRunKg,
          milkPowder:row.variableCostBreakdown.milkPowder.costRp/row.productionRunKg,
          packaging:row.variableCostBreakdown.packaging.costRp/row.productionRunKg
        });
        const impliedBepPackages=row.bepRevenueReportedRp/(revenuePerKg*row.packageWeightKg);
        return Object.freeze({...row,hppRpPerKg:costPerKg,sellingPriceRpPerKg:revenuePerKg,
          grossSpreadRpPerKg:revenuePerKg-costPerKg,hppRpPerPackage:costPerKg*row.packageWeightKg,
          sellingPriceRpPerPackage:revenuePerKg*row.packageWeightKg,
          costCompositionPerKg:Object.freeze({fixed:fixedPerKg,variable:variablePerKg,total:costPerKg,
            fixedBreakdown:fixedBreakdownPerKg,variableBreakdown:variableBreakdownPerKg}),
          costCompositionPerPackage:Object.freeze({fixed:fixedPerKg*row.packageWeightKg,
            variable:variablePerKg*row.packageWeightKg,total:costPerKg*row.packageWeightKg}),
          revenueCostRatioDerived:row.revenueRpPerRun/row.totalCostRpPerRun,
          grossSurplusRpPerRun:row.revenueRpPerRun-row.totalCostRpPerRun,
          grossSurplusRpPerKg:revenuePerKg-costPerKg,
          bepReconciliation:Object.freeze({abstractValue:row.bePReportedAbstract,abstractUnit:row.bepAbstractUnit,
            bodyValue:row.bepReportedBody,bodyUnit:row.bepBodyUnit,revenueRp:row.bepRevenueReportedRp,
            revenueImpliedPackages:impliedBepPackages,abstractPackageRevenueRp:row.bePReportedAbstract*revenuePerKg*row.packageWeightKg,
            unitConflict:true}),
          normalizationStatus:"conditional_arithmetic_only_cost_period_alignment_unresolved",
          fixedCostPeriodAlignmentVerified:false,comparableUnitCostEligible:false,
          runtimeEligible:false,recipeEligible:false,gameParameterApproved:false});
      }
      if(row.caseId==="UINSUSKA_HOUSEHOLD_MAGGOT"){
        const costComponentsPerKg=Object.freeze({
          maggotEggs:row.costBreakdown.maggotEggsRp/row.outputKgPerBatch,
          variableOverhead:row.costBreakdown.variableOverheadRp/row.outputKgPerBatch,
          fixedOverhead:row.costBreakdown.fixedOverheadRp/row.outputKgPerBatch,
          directLabor:row.costBreakdown.directLaborRp/row.outputKgPerBatch
        });
        return Object.freeze({...row,
          grossSpreadRpPerKg:row.marketPriceRpPerKg-row.hppRpPerKg,
          costComponentsPerKg,
          costComponentSumPerKg:Object.values(costComponentsPerKg).reduce((sum,value)=>sum+value,0),
          marketPurchaseValueRpPerKg:row.marketPriceRpPerKg,
          avoidedPurchaseCostRpPerKg:row.avoidedPurchaseCostRpPerBatch/row.outputKgPerBatch,
          avoidedPurchaseSavingPct:row.avoidedPurchaseCostRpPerBatch/row.marketPurchaseValueRpPerBatch*100,
          avoidedPurchaseSavingIsCashRevenue:false,
          cycleOutputKgPerDayEquivalent:row.outputKgPerBatch/row.cycleDays,
          annualizationAllowed:false,
          laborOpportunityCostIncluded:false,
          substrateLogisticsFullyCosted:false,
          productMassBasisVerified:false,
          recipeEligible:false,runtimeEligible:false,gameParameterApproved:false});
      }
      return Object.freeze({...row,grossSpreadRpPerKg:row.marketPriceRpPerKg-row.hppRpPerKg,runtimeEligible:false});
    });
    const feedingTrialComparisons=evidence.feedingTrials.map(study=>{
      const control=study.treatments.find(row=>row.id===study.controlTreatmentId)||study.treatments[0]||null;
      const metrics=[
        ["feedIntake",["feedIntakeGramPerBird","feedIntakeGramPerBirdWeek","feedIntakeGramPerBirdDay","feedIntakeGramPerBirdTrial"],"g_per_bird_per_study_period"],
        ["bodyWeightGain",["bodyWeightGainGramPerBird","weightGainGramPerBirdWeek","bodyWeightGainGramPerBirdDay","bodyWeightGainGramPerBirdTrial"],"g_per_bird_per_study_period"],
        ["finalBodyWeight",["finalBodyWeightGram","bodyWeightAt35DaysGramPerBird"],"g_per_bird_at_harvest"],
        ["fcr",["fcr"],"kg_feed_per_kg_gain"],
        ["iofc",["iofcRpPerBird"],"IDR_per_bird"],
        ["iofcc",["iofccIDRPerKgLiveWeight"],"IDR_per_kg_live_weight"],
        ["finisherFeedCost",["finisherFeedCostIDRPerKg"],"IDR_per_kg_finisher_feed"],
        ["totalFeedCost",["totalFeedCostIDRPerBird"],"IDR_per_bird"],
        ["processingCost",["processingCostIDRPerKg"],"IDR_per_kg_processed_feed"]
      ];
      const comparisonRows=study.treatments.map(treatment=>{
        const comparisonToControl={controlTreatmentId:control?control.id??"control":null};
        for(const [metricName,keys,unit] of metrics){
          const key=keys.find(candidate=>Number.isFinite(treatment[candidate])&&control&&Number.isFinite(control[candidate]));
          if(!key){
            comparisonToControl[metricName]=null;
            continue;
          }
          const value=treatment[key],baseline=control[key],delta=value-baseline;
          comparisonToControl[metricName]=Object.freeze({
            value,controlValue:baseline,absoluteDelta:delta,
            percentDelta:baseline===0?null:delta/baseline*100,
            unit:key.endsWith("Week")?"g_per_bird_per_week":key.endsWith("Day")?"g_per_bird_per_day":unit
          });
        }
        return Object.freeze({...treatment,comparisonToControl:Object.freeze(comparisonToControl),
          runtimeEligible:false,recipeEligible:false,gameParameterApproved:false});
      });
      return Object.freeze({
        sourceRecordId:study.sourceRecordId,study:study.study,
        sourceUrl:study.sourceUrl,sourceLocator:study.sourceLocator,design:study.design,
        treatments:Object.freeze(comparisonRows),significance:study.significance,
        comparisonBasis:study.comparisonBasis||"each treatment compared only with the zero-inclusion control in the same study",
        crossStudyPoolingAllowed:false,runtimeEligible:false,recipeEligible:false,
        gameParameterApproved:false
      });
    });
    return Object.freeze({
      status:"derived_research_translation_preview",
      method:"study-specific denominator-preserving arithmetic; no pooling across incomparable cases",
      sourceRecords:evidence.sourceRecords,
      sragenPerBird:Object.freeze(sragenPerBird),
      banjarmasin:evidence.banjarmasin,
      malang:evidence.malang,
      westSumatraPerKg:Object.freeze(westSumatraPerKg),
      bsfBusinessCases:Object.freeze(bsf),
      feedingTrials:Object.freeze(feedingTrialComparisons),
      nutrientStudies:evidence.nutrientStudies||Object.freeze([]),
      substrateStudies:Object.freeze((evidence.substrateStudies||[]).map(study=>{
        if(study.sourceRecordId==="ACADEMIC-BSF-SUBSTRATE-MAPPING-FITRIANA-2025-PRESIPITASI-22-3"){
          const mass=study.reportedMassBalance||{};
          const input=study.reportedSubstrateTonnesPerCycle;
          const wetLarvae=mass.wetLarvaeTonnes, dryLarvae=mass.dryLarvaeTonnes;
          const wetFrass=mass.wetFrassTonnes, dryFrass=mass.dryFrassTonnes;
          const finite=[input,wetLarvae,dryLarvae,wetFrass,dryFrass].every(Number.isFinite);
          const round=value=>Number(value.toFixed(8));
          const wetOutputs=finite?round(wetLarvae+wetFrass):null;
          const dryOutputs=finite?round(dryLarvae+dryFrass):null;
          return Object.freeze({...study,
            derivedMassBalance:Object.freeze({
              substrateWetInputTonnesPerCycle:finite?input:null,
              wetLarvaeOutputTonnes:finite?wetLarvae:null,
              dryLarvaeOutputTonnes:finite?dryLarvae:null,
              larvaeDryMatterPctOfWetOutput:finite?dryLarvae/wetLarvae*100:null,
              larvaeMoisturePctWetBasis:finite?(1-dryLarvae/wetLarvae)*100:null,
              wetFrassOutputTonnes:finite?wetFrass:null,
              dryFrassOutputTonnes:finite?dryFrass:null,
              frassDryMatterPctOfWetOutput:finite?dryFrass/wetFrass*100:null,
              frassMoisturePctWetBasis:finite?(1-dryFrass/wetFrass)*100:null,
              totalMeasuredWetOutputsTonnes:wetOutputs,
              totalMeasuredDryOutputsTonnes:dryOutputs,
              measuredWetOutputsPctOfWetSubstrate:finite?wetOutputs/input*100:null,
              dryOutputsPerWetSubstrateInputPct:finite?dryOutputs/input*100:null,
              unallocatedWetInputMinusMeasuredOutputsTonnes:finite?round(input-wetOutputs):null,
              unallocatedMassInterpretation:"arithmetic remainder only; not a measured residue, evaporation, gas, respiration, or process-loss quantity",
              basis:"reported 14-day study cycle; wet and dry product outputs retained separately",
              sourceValuesRounded:true,
              calibrationEligible:false,runtimeEligible:false,gameParameterApproved:false
            }),
            runtimeEligible:false,gameParameterApproved:false
          });
        }
        if(study.sourceRecordId==="ACADEMIC-BSFL-SUBSTRATE-FRASS-CHITIN-ASIRY-2026-BER-116-3"){
          const design=study.design||{},performance=study.performance||{};
          const levels=design.vfwPct||[];
          const fcr=performance.feedConversionGFeedPerGGain||[];
          const reduction=performance.substrateReductionPct||[];
          const survival=performance.survivalPct||[];
          const round=value=>Number(value.toFixed(8));
          const rows=levels.map((vfwPct,index)=>Object.freeze({
            vfwPct,
            feedConversionGFeedPerGGain:Number.isFinite(fcr[index])?fcr[index]:null,
            substrateReductionPct:Number.isFinite(reduction[index])?reduction[index]:null,
            substrateRemainingPct:Number.isFinite(reduction[index])?round(100-reduction[index]):null,
            survivalPct:Number.isFinite(survival[index])?survival[index]:null,
            denominator:"1.5_kg_substrate_per_replicate; 200_larvae; 16_day_trial"
          }));
          return Object.freeze({...study,
            derivedTreatmentRows:Object.freeze(rows),
            metricSeparation:"substrate reduction measures waste-substrate disappearance; feed conversion measures feed mass per larval biomass gain. They are not interchangeable or a single optimization score.",
            runtimeEligible:false,gameParameterApproved:false,recipeEligible:false
          });
        }
        return Object.freeze({...study,runtimeEligible:false,gameParameterApproved:false});
      })),
      processingStudies:Object.freeze((evidence.processingStudies||[]).map(study=>{
        if(study.sourceRecordId==="ACADEMIC-BSFL-DRYING-ENERGY-MUNGCHU-2026-INSECTS-17-10"){
          const design=study.design;
          const dryMatterKg=design.batchMassKg*(1-design.initialMoistureWetBasisPct/100);
          const finalProductKg=dryMatterKg/(1-design.finalMoistureTargetWetBasisPct/100);
          const waterRemovedKg=design.batchMassKg-finalProductKg;
          const tariff=utilityBenchmark&&utilityBenchmark.businessB2TR
            ?utilityBenchmark.businessB2TR:null;
          const tariffRate=tariff&&Number.isFinite(tariff.regularRateRpPerKWh)
            ?tariff.regularRateRpPerKWh:null;
          const round=value=>Number(value.toFixed(8));
          const conditions=study.conditions.map(condition=>{
            const energyCost=tariffRate===null?null:round(condition.totalEnergyKWh*tariffRate);
            return Object.freeze({
              ...condition,
              kWhPerKgInitialWetInput:round(condition.totalEnergyKWh/design.batchMassKg),
              kWhPerKgFinalDryProduct:round(condition.totalEnergyKWh/finalProductKg),
              kWhPerKgWaterRemoved:round(condition.totalEnergyKWh/waterRemovedKg),
              electricityCostRpPer12KgWetBatch:energyCost,
              electricityCostRpPerKgInitialWetLarvae:energyCost===null?null:round(energyCost/design.batchMassKg),
              electricityCostRpPerKgEstimatedDryProduct:energyCost===null?null:round(energyCost/finalProductKg),
              energyCostScenario:tariffRate===null?"tariff_unavailable":"marginal_energy_component_only_b2_tr_q4_2026",
              denominatorBasis:"12_kg_initial_wet_larvae_batch; dry_matter_conserved_assumption",
              calibrationEligible:false,commercialTransferEligible:false
            });
          });
          return Object.freeze({...study,
            derivedMassBalance:Object.freeze({dryMatterKg,estimatedFinalProductKg:finalProductKg,estimatedWaterRemovedKg:waterRemovedKg,
              assumption:"dry matter conserved; no solids loss or sampling loss; derived from 12 kg at 64.83% initial and 10% final wet-basis moisture",
              massBalanceEligibleForRuntime:false}),
            derivedEnergyConditions:Object.freeze(conditions),
            electricityCostScenario:Object.freeze({
              tariffSource:tariff?tariff:null,
              rateRpPerKWh:tariffRate,
              effectivePeriod:utilityBenchmark&&utilityBenchmark.source?utilityBenchmark.source.effectivePeriod:null,
              customerClassAssumption:"B-2/TR regular tariff scenario only; do not infer the player's actual PLN class",
              billTreatment:"marginal energy component only; regular B-2/TR minimum billing, PPJ, administration, connection and reactive-energy charges are excluded",
              tariffClassSelectionRequired:true,
              runtimeEligible:false,gameParameterApproved:false
            }),
            comparableCommercialEnergyEligible:false,commercialEnergyCalibrationEligible:false,runtimeEligible:false,gameParameterApproved:false,
            interpretation:"study-specific engineering energy translation; Q4 2026 B-2/TR marginal tariff scenario only; retain each temperature/rotation condition separately",
            blanchingWaterUseLitersPer12KgBatch:null,blanchingWaterCostRpPerBatch:null,
            blanchingWaterStatus:"not_reported_by_source",runtimeEligible:false,gameParameterApproved:false});
        }
        if(study.sourceRecordId==="BUTWONG-ETAL-CASE-STUDIES-THERMAL-ENGINEERING-2025-105582"){
          const tariff=utilityBenchmark&&utilityBenchmark.businessB2TR?utilityBenchmark.businessB2TR:null;
          const tariffRate=tariff&&Number.isFinite(tariff.regularRateRpPerKWh)?tariff.regularRateRpPerKWh:null;
          const sec=study.derived.specificEnergyKWhPerKgWaterEvaporated;
          const round=value=>Number(value.toFixed(8));
          return Object.freeze({...study,
            translatedInfraredDrying:Object.freeze({
              reportedSpecificEnergyMJPerKgWaterEvaporated:study.design.bestReportedSpecificEnergyMJPerKgWaterEvaporated,
              convertedSpecificEnergyKWhPerKgWaterEvaporated:sec,
              referenceTemperatureC:study.design.bestReportedTemperatureC,
              electricityCostScenarioRpPerKgWaterEvaporated:tariffRate===null?null:round(sec*tariffRate),
              electricityTariffRateRpPerKWh:tariffRate,
              tariffScenario:"B-2/TR regular Q4 2026 marginal tariff; conditional only",
              electricityCostPerKgFreshLarvae:null,
              electricityCostPerKgDriedLarvae:null,
              batchEnergyKWh:null,
              batchMassKg:null,
              energyDenominator:"kg_water_evaporated",
              requiresBatchMassBalanceForProductCost:true,
              intendedUse:"dried BSFL for cricket feed",
              poultryRecipeTransferEligible:false,
              runtimeEligible:false,gameParameterApproved:false,commercialTransferEligible:false
            }),
            interpretation:"infrared-dryer engineering benchmark; tariff scenario applies only to marginal energy per kg water evaporated, not per kg product",
            runtimeEligible:false,gameParameterApproved:false
          });
        }
        if(study.sourceRecordId==="EAWAG-SANDEC-BSFL-FRACTIONATION-GUIDE-2021"){
          const dry=study.reportedYields.dry;
          const wet=study.reportedYields.wet;
          const dryMean= dry.pressCakeFromDriedInputPct.mean + dry.crudeFatFromDriedInputPct.mean;
          return Object.assign({},study,{
            translatedFractionation:Object.freeze({
              dryProcessing:Object.freeze({
                pressCakeYieldMeanPct:dry.pressCakeFromDriedInputPct.mean,
                pressCakeYieldSdPct:dry.pressCakeFromDriedInputPct.sd,
                crudeFatYieldMeanPct:dry.crudeFatFromDriedInputPct.mean,
                crudeFatYieldSdPct:dry.crudeFatFromDriedInputPct.sd,
                meanOutputClosurePct:dryMean,
                unallocatedMeanPct:100-dryMean,
                inputDenominator:"dried_larvae_input",
                mealYieldFromFreshLarvaePct:dry.mealFromFreshLarvaePct.mean,
                fatYieldFromFreshLarvaePct:dry.fatFromFreshLarvaePct.mean,
                yieldPoolableWithWetProcess:false
              }),
              wetProcessing:Object.freeze({
                pressCakeYieldMeanPct:wet.pressCakeFromFreshInputPct.mean,
                pressCakeYieldSdPct:wet.pressCakeFromFreshInputPct.sd,
                pressLiquidYieldMeanPct:wet.pressLiquidFromFreshInputPct.mean,
                pressLiquidYieldSdPct:wet.pressLiquidFromFreshInputPct.sd,
                pressLiquidSaleableOil:false,
                inputDenominator:"fresh_larvae_input",
                mealYieldFromFreshLarvaePct:wet.mealFromFreshLarvaePct.mean,
                yieldPoolableWithDryProcess:false
              }),
              screwPressRatedCapacity:Object.freeze({
                dryInputKgPerHour:study.equipment.dryScrewPressCapacityKgPerHour,
                wetInputKgPerHour:study.equipment.wetScrewPressCapacityKgPerHour,
                ratedPowerKW:study.equipment.screwPressPowerW/1000,
                dryNameplateEnergyScenarioKWhPerKgInput:Number((study.equipment.screwPressPowerW/1000/study.equipment.dryScrewPressCapacityKgPerHour).toFixed(8)),
                wetNameplateEnergyScenarioKWhPerKgInput:Number((study.equipment.screwPressPowerW/1000/study.equipment.wetScrewPressCapacityKgPerHour).toFixed(8)),
                actualMeteredEnergyKWhPerKgInput:null
              }),
              grinderRatedCapacity:Object.freeze({
                pressCakeKgPerHour:study.equipment.grinderCapacityKgPressCakePerHour,
                ratedPowerKW:study.equipment.grinderPowerW/1000,
                nameplateEnergyScenarioKWhPerKgPressCake:Number((study.equipment.grinderPowerW/1000/study.equipment.grinderCapacityKgPressCakePerHour).toFixed(8)),
                actualMeteredEnergyKWhPerKgPressCake:null,
                targetMealParticleSizeMicrometres:Object.freeze(study.equipment.grindingParticleSizeMicrometres.slice())
              }),
              crudeFatFiltration:Object.freeze({
                filtrationHoursPerKgCrudeFatRange:Object.freeze(study.refining.filtrationTimeHoursPerKgCrudeFatRange.slice()),
                vacuumPumpRatedPowerKW:study.refining.vacuumPumpRatedPowerW/1000,
                conditionalNameplateElectricityKWhPerKgCrudeFatRange:Object.freeze(study.refining.filtrationTimeHoursPerKgCrudeFatRange.map(hours=>Number((hours*study.refining.vacuumPumpRatedPowerW/1000).toFixed(8)))),
                passiveFiltrationAvailable:true,
                actualMeteredEnergyKWhPerKgCrudeFat:null
              }),
              wetPressCakeDrying:Object.freeze({
                temperatureC:65,
                hoursRange:Object.freeze(study.equipment.wetCakeDryingHoursRange.slice()),
                ovenLoadKgPerTray:study.equipment.wetCakeOvenLoadKgPerTray,
                gasOrElectricityConsumption:null
              }),
              crudeOilSolidsUpToPct:study.refining.crudeOilSolidsUpToPct,
              refinedOilRecoveryPct:null,
              runtimeEligible:false,
              gameParameterApproved:false
            }),
            interpretation:"dry and wet fractionation are separate pathways; equipment capacities and nameplate energy scenarios are source-listed but not metered local operating costs; wet press liquid is not saleable oil",
            runtimeEligible:false,
            gameParameterApproved:false,
            recipeEligible:false
          });
        }
        if(study.sourceRecordId==="SUDWISCHER-ETAL-JFS-2025-BSFL-PROCESSING"){
          const dry=study.design.dryProcess,wet=study.design.wetTechnicalProcess;
          return Object.assign({},study,{
            translatedIndustrialProcessing:Object.freeze({
              dryPathway:Object.freeze({
                freshLarvaeBatchKg:dry.freshLarvaeBatchKg,
                dryingTemperatureC:dry.dryingTemperatureC,
                dryingDurationHours:dry.dryingDurationMinutes/60,
                targetResidualMoistureBelowPct:dry.targetResidualMoistureBelowPct,
                screwPressSteadyStateMassFlowKgPerHour:dry.steadyStateMassFlowKgPerHour,
                screwPressResidenceTimeSeconds:dry.pressResidenceTimeSeconds,
                screwPressThroughputScenarioEligible:false,
                dryerElectricityKWhPerBatch:null,
                pressElectricityKWhPerKg:null,
                energyCostRpPerKg:null
              }),
              wetPathway:Object.freeze({
                larvaeBatchKg:wet.larvaeBatchKg,
                acidSolutionLitresPerBatch:wet.acidSolutionVolumeLitres,
                acidSolutionLitresPerKgLarvae:Number((wet.acidSolutionVolumeLitres/wet.larvaeBatchKg).toFixed(8)),
                acidConcentrationM:wet.acidConcentrationM,
                reactorHeatingCapacityKW:wet.heatingCapacityKW,
                decanterResidenceTimeSeconds:wet.decanterResidenceTimeSeconds,
                reactorElectricityKWhPerBatch:null,
                chemicalCostRpPerKg:null,
                wetMealYieldPct:null
              }),
              commercialCapacityValidated:false,
              indonesiaCostTransferApproved:false,
              hygieneValidationRequired:true,
              runtimeEligible:false,
              gameParameterApproved:false
            }),
            runtimeEligible:false,gameParameterApproved:false,recipeEligible:false
          });
        }
        if(study.sourceRecordId==="PINEM-ETAL-BSFL-OIL-PURIFICATION-2026-BIOCONF-04001"){
          const q=study.reportedResults;
          return Object.assign({},study,{
            translatedOilPurification:Object.freeze({
              sequence:Object.freeze(study.design.sequence.slice()),
              bleachingEarthScenarios:Object.freeze([
                Object.freeze({bleachingEarthPct:q.crudeOilRecoveryPctByBleachingEarth.fivePct===null?null:5,reportedOilRecoveryPct:q.crudeOilRecoveryPctByBleachingEarth.fivePct,bleachingEarthKgPerKgCrudeOil:0.05}),
                Object.freeze({bleachingEarthPct:7,reportedOilRecoveryPct:q.crudeOilRecoveryPctByBleachingEarth.sevenPct,bleachingEarthKgPerKgCrudeOil:0.07})
              ]),
              reportedQualityChange:Object.freeze({
                freeFattyAcidBeforePct:q.freeFattyAcidBeforePct,freeFattyAcidAfterPct:q.freeFattyAcidAfterPct,
                moistureBeforePct:q.moistureBeforePct,moistureAfterPct:q.moistureAfterPct,
                impuritiesBeforePct:q.impuritiesBeforePct,impuritiesAfterPct:q.impuritiesAfterPct,
                viscosityBeforeCSt:q.viscosityBeforeCSt,viscosityAfterCSt:q.viscosityAfterCSt
              }),
              recoveryDenominatorVerified:false,
              refinedOilMassBalancePerKgCrudeOil:null,
              bleachingEarthCostRpPerKgCrudeOil:null,
              chemicalCostRpPerKgCrudeOil:null,
              waterUseLitresPerKgCrudeOil:null,
              energyKWhPerKgCrudeOil:null,
              wastewaterAndSludgeCostRpPerKgCrudeOil:null,
              foodFeedGradeEligibility:false,
              runtimeEligible:false,gameParameterApproved:false
            }),
            runtimeEligible:false,gameParameterApproved:false,recipeEligible:false
          });
        }
        if(study.sourceRecordId==="AOCS-BSFL-TEMPERATURE-CONTROLLED-PRESSING-2025"){
          return Object.assign({},study,{
            translatedPressing:Object.freeze({
              testedTemperaturesC:Object.freeze(study.design.pressingTemperaturesC.slice()),
              reportedOilYieldPct:study.reportedFindings.oilYieldPct,
              oilYieldDenominator:study.reportedFindings.oilYieldDenominator,
              normalizedOilYieldPerKgInput:null,
              mealYieldPct:null,
              pressThroughputKgPerHour:null,
              electricityKWhPerKg:null,
              energyCostRpPerKg:null,
              qualityAt110C:Object.freeze({
                peroxideValueMeqPerKg:study.reportedFindings.peroxideValueMeqPerKg,
                freeFattyAcidPct:study.reportedFindings.freeFattyAcidPct,
                carotenoidsMgPerKg:study.reportedFindings.carotenoidsMgPerKg,
                mealProteinDispersibilityIndexPct:study.reportedFindings.mealProteinDispersibilityIndexPct
              }),
              denominatorVerificationRequired:true,
              runtimeEligible:false,
              gameParameterApproved:false
            }),
            runtimeEligible:false,
            gameParameterApproved:false,
            recipeEligible:false
          });
        }
        if(study.sourceRecordId==="ACADEMIC-IPB-BSFL-ROTARY-DRYER-ALGHIFARI-2026"){
          const best=study.bestReportedCondition;
          return Object.freeze({...study,
            derivedCapacity:Object.freeze({actualToTheoreticalCapacityPct:best.actualCapacityKgPerBatch/study.design.theoreticalCapacityKgPerBatch*100,
              actualOperationalCapacityKgPerBatch:best.actualCapacityKgPerBatch,
              theoreticalCapacityKgPerBatch:study.design.theoreticalCapacityKgPerBatch,
              energyPerBatchKWh:null,energyPerKgOutputKWh:null}),
            comparableDryingCostEligible:false,energyCalibrationEligible:false,runtimeEligible:false,gameParameterApproved:false});
        }
        if(study.sourceRecordId==="GRAU-ETAL-BSFL-SURABAYA-TIME-MOTION-2023"){
          const steps=study.timeMotionRows||[];
          return Object.freeze({...study,
            translatedTimeMotion:Object.freeze(steps.map(step=>Object.freeze({
              process:step.process,laborHoursPerKgOutput:step.hoursPerKg,
              denominator:step.denominator,
              laborCostRpPerKgOutput:null,
              electricityKWhPerKgOutput:null,waterUsePerKgOutput:null,
              sourceSpecific:true
            }))),
            costStructureMethod:Object.freeze({
              equipmentMaintenancePctOfEquipmentCapex:study.costMethod.equipmentMaintenancePctOfEquipmentCapex,
              depreciationMethod:study.costMethod.depreciationMethod,
              salvageValueAssumed:study.costMethod.depreciationSalvageValueAssumed,
              equipmentMaximumUsefulLifeYears:study.costMethod.equipmentMaximumUsefulLifeYears,
              installationAndIntegrationPctOfEquipmentCost:study.costMethod.installationAndIntegrationPctOfEquipmentCost,
              utilityCostMethod:study.costMethod.utilityCostMethod,
              currentRpCostEligible:false
            }),
            boilingWaterUsePerKgSanitisedLarvae:null,
            pelletizingElectricityKWhPerKg:null,
            runtimeEligible:false,gameParameterApproved:false
          });
        }
        if(study.sourceRecordId==="DUCA-ETAL-BSFL-MEDIUM-SCALE-LCA-2025"){
          const inventory=study.inventory;
          const millEnergy=inventory.organicResidueMillEnergyKWhPerTonneFreshLarvae;
          const conditionalKWhPerKg=inventory.millReportedEnergyKWh/inventory.millRatedCapacityKgPerHour;
          const reportedKWhPerKgFreshLarvae=millEnergy.map(value=>Number((value/1000).toFixed(8)));
          return Object.freeze({...study,
            derivedInventory:Object.freeze({
              functionalUnit:study.functionalUnit,
              organicResidueMillingKWhPerTonneFreshLarvae:Object.freeze(millEnergy.slice()),
              organicResidueMillingKWhPerKgFreshLarvae:Object.freeze(reportedKWhPerKgFreshLarvae),
              millReportedElectricityKWh:inventory.millReportedEnergyKWh,
              millEnergyLabelTimeBasis:inventory.millEnergyLabelTimeBasis,
              millRatedCapacityKgPerHour:inventory.millRatedCapacityKgPerHour,
              conditionalKWhPerKgResidueInputIf2_2KWhIsPerOperatingHour:Number(conditionalKWhPerKg.toFixed(8)),
              cleaningWaterKgPerTonneFreshLarvae:Object.freeze(inventory.cleaningWaterKgPerTonneFreshLarvae.slice()),
              cleaningWaterKgPerKgFreshLarvae:Object.freeze(inventory.cleaningWaterKgPerTonneFreshLarvae.map(value=>Number((value/1000).toFixed(8)))),
              millUsefulLifeYears:inventory.millAndSieveEquipmentLifetimesYears.mill,
              sieveUsefulLifeYears:inventory.millAndSieveEquipmentLifetimesYears.multidimensionalSieve,
              pelletizingElectricityKWhPerKg:null,
              blanchingWaterUseLitersPerKgLarvae:null
            }),
            energyConflict:Object.freeze({
              status:"time_basis_and_functional_unit_mismatch",
              reportedInventoryKWhPerKgFreshLarvae:Object.freeze(reportedKWhPerKgFreshLarvae),
              reportedInventoryDenominator:"kg_fresh_larvae_output",
              equipmentCapacityDenominator:"kg_organic_residue_input_per_hour",
              reportedMillElectricityKWh:inventory.millReportedEnergyKWh,
              reportedMillEnergyTimeBasis:inventory.millEnergyLabelTimeBasis,
              conditionalKWhPerKgResidueInputIf2_2KWhIsPerOperatingHour:Number(conditionalKWhPerKg.toFixed(8)),
              directIntensityComparisonEligible:false,
              handling:"source labels mill as 2.2 kWh (100 kg/h) without an explicit time basis; 0.022 kWh/kg residue input is conditional only if 2.2 kWh means one operating-hour consumption. LCA inventory is per kg fresh-larvae output, while mill capacity is per kg organic-residue input; do not divide one by the other or infer an energy-efficiency ratio"
            }),
            processScope:Object.freeze({
              milling:"organic residue pre-processing before larval feeding; not post-harvest dried-larvae meal grinding",
              water:"cleaning water only; not blanching or substrate hydration",
              indonesiaTransferEligible:false
            }),
            runtimeEligible:false,gameParameterApproved:false
          });
        }
        if(study.sourceRecordId==="ACADEMIC-BSFL-PROTIX-LCA-FRANCIS-2025-JCLP-521-146240"){
          const legacy=study.inventory.legacy2019PerKgFreshLarvae;
          const updated=study.inventory.updated2023PerKgDriedLarvae;
          return Object.freeze({...study,
            translatedInventory:Object.freeze({
              legacy2019PerKgFreshLarvae:Object.freeze({...legacy}),
              updated2023PerKgDriedLarvae:Object.freeze({...updated}),
              legacyGrindingKWhPerKgFreshLarvae:legacy.grindingElectricityKWh,
              legacyPalletizingKWhPerKgFreshLarvae:legacy.palletizingElectricityKWh,
              legacyPalletizingIsFeedPelletizing:false,
              legacyCleaningWaterLitresPerKgFreshLarvae:Object.freeze({
                nurseryBreedingUtilitiesClimate:legacy.nurseryBreedingUtilitiesClimateCleaningWaterLitres,
                processingSeparation:legacy.processingSeparationCleaningWaterLitres
              }),
              legacyGrindingCostRpPerKg:null,
              updatedStageSpecificGrindingEnergyKWhPerKg:null,
              feedPelletizingElectricityKWhPerKg:null,
              blanchingWaterLitresPerKg:null
            }),
            comparisonGate:Object.freeze({
              status:"legacy_2019_and_updated_2023_inventory_not_poolable",
              legacyDenominator:"kg_fresh_larvae",
              updatedDenominator:"kg_dried_larvae",
              reason:"The legacy 2019 table lists stage-specific flows; the 2023 column aggregates processing/separation and uses dried-larvae basis. Palletizing is logistics handling, not feed pelleting.",
              indonesiaTransferEligible:false
            }),
            runtimeEligible:false,gameParameterApproved:false,calibrationEligible:false
          });
        }
        if(study.sourceRecordId==="ACADEMIC-BSFL-EXTRUSION-WETHTHASINGHE-NMBU-2021"){
          const round=value=>Number(value.toFixed(8));
          const rows=study.operatingConditions.map(row=>Object.freeze({
            ...row,
            specificMechanicalEnergyKWhPerKg:round(row.specificMechanicalEnergyWhPerKg/1000),
            waterAdditionKgPerKgExtruderThroughput:round(row.waterAdditionKgPerHour/row.throughputKgPerHour),
            drivePowerThroughputProxyKWhPerKg:round(row.drivePowerKW/row.throughputKgPerHour),
            drivePowerProxyIsMeteredElectricity:false,
            electricityCostRpPerKg:null,
            runtimeEligible:false,gameParameterApproved:false
          }));
          return Object.freeze({...study,
            derivedOperatingConditions:Object.freeze(rows),
            energyReconciliation:Object.freeze({
              status:"mechanical_energy_and_drive_power_proxy_not_reconciled",
              specificMechanicalEnergyRangeWhPerKg:Object.freeze([Math.min(...rows.map(row=>row.specificMechanicalEnergyWhPerKg)),Math.max(...rows.map(row=>row.specificMechanicalEnergyWhPerKg))]),
              specificMechanicalEnergyRangeKWhPerKg:Object.freeze([round(Math.min(...rows.map(row=>row.specificMechanicalEnergyWhPerKg))/1000),round(Math.max(...rows.map(row=>row.specificMechanicalEnergyWhPerKg))/1000)]),
              drivePowerThroughputProxyRangeKWhPerKg:Object.freeze([Math.min(...rows.map(row=>row.drivePowerThroughputProxyKWhPerKg)),Math.max(...rows.map(row=>row.drivePowerThroughputProxyKWhPerKg))]),
              note:"SME is calculated as mechanical energy per kg; drive power divided by throughput is only a separate power/throughput proxy. Neither is confirmed metered electricity consumption."
            }),
            waterAddition:Object.freeze({
              rangeKgPerKgExtruderThroughput:Object.freeze([Math.min(...rows.map(row=>row.waterAdditionKgPerKgExtruderThroughput)),Math.max(...rows.map(row=>row.waterAdditionKgPerKgExtruderThroughput))]),
              basis:"experimental extruder process water addition / throughput; not blanching, washing or total process water"
            }),
            feedPelletizingElectricityKWhPerKg:null,
            electricityCostRpPerKg:null,
            runtimeEligible:false,gameParameterApproved:false,recipeEligible:false
          });
        }
        if(study.sourceRecordId==="RAMDANI-ETAL-JURIT-MAGGOT-FEED-PELLETIZER-2026"){
          const outputKgPerHour=study.measuredPerformance.averageWetPelletOutputGramsPerMinute*60/1000;
          return Object.freeze({...study,
            translatedPelletizing:Object.freeze({
              observedOutputKgPerHour:study.measuredPerformance.extrapolatedOutputKgPerHour,
              independentlyRecalculatedOutputKgPerHour:Number(outputKgPerHour.toFixed(8)),
              reportedSpecificEnergyEstimateKWhPerKgWetPellets:study.measuredPerformance.reportedSpecificEnergyKWhPerKgWetPellets,
              energyEvidenceClass:"calculated_estimate_not_metered",
              impliedEnergyKWhPerHourAtReportedOutput:Number((study.measuredPerformance.reportedSpecificEnergyKWhPerKgWetPellets*outputKgPerHour).toFixed(8)),
              preliminaryCombinedRawMaterialAndElectricityCostRpPerKgWetPellets:study.preliminaryCostRpPerKgWetPellets,
              electricityOnlyCostRpPerKg:null,
              laborCostRpPerKg:null,maintenanceCostRpPerKg:null,depreciationRpPerKg:null,
              productMoisturePct:null,energyMeterVerificationRequired:true
            }),
            transferGate:Object.freeze({status:"prototype_reference_only",formulation:study.formulation,productBasis:"wet_pellets",speciesScope:"catfish_feed",poultryFeedTransferEligible:false,indonesiaCommercialCalibrationEligible:false}),
            runtimeEligible:false,gameParameterApproved:false,recipeEligible:false
          });
        }
        if(study.sourceRecordId==="BSFL-WET-MODE-FRACTIONATION-ENERGY-2021-PROCESSES-9-11-1888"){
          const energy=study.energyInventory;
          return Object.freeze({...study,
            translatedBlanching:Object.freeze({
              steamBlanchingKWhPer500gFreshLarvae:energy.steamBlanching500gFreshLarvaeKWh,
              steamBlanchingKWhPerKgFreshLarvae:Number((energy.steamBlanching500gFreshLarvaeKWh/0.5).toFixed(8)),
              boilingWaterHeatingKWhPerKgWater:energy.boilingOneKgWaterKWh,
              steamBlanchingCostRpPerKg:null,
              processWaterLitresPerKg:null,
              evidenceScale:"laboratory_batch_500g",
              boilingWaterHeatingSeparateBoundary:true
            }),
            runtimeEligible:false,gameParameterApproved:false,calibrationEligible:false
          });
        }
        if(study.sourceRecordId==="BSFL-BLANCHING-WATER-RATIO-ENTOMO-AGROINDUSTRIAL-2023"){
          return Object.freeze({...study,
            translatedBlanchingWater:Object.freeze({
              grossImmersionWaterInputRatioLitresPerKgLarvae:study.derivedWaterInputLitresPerKgLarvae,
              netFreshWaterConsumptionLitresPerKg:null,
              coolingWaterLitresPerKg:null,
              wastewaterDischargeLitresPerKg:null,
              waterReuseRatePct:null,
              ratioType:"gross_process_immersion_input_not_net_consumption",
              processTemperatureC:study.design.blanchingTemperatureC,
              processTimeSeconds:study.design.blanchingTimeSeconds
            }),
            runtimeEligible:false,gameParameterApproved:false,calibrationEligible:false
          });
        }
        return Object.freeze({...study,runtimeEligible:false,gameParameterApproved:false});
      })),
      unmeasuredProcessingInputs:Object.freeze({
        blanchingWaterLitersPerKgLarvae:null,
        feedPelletizingElectricityKWhPerKg:null,
        postHarvestMealGrindingElectricityKWhPerKg:null,
        processWaterCostRpPerKg:null,
        status:"butuh_riset_lanjutan",
        researchReferences:Object.freeze({
          grossBlanchingImmersionInputLitresPerKgLarvae:10,
          steamBlanchingLabEnergyKWhPerKgFreshLarvae:0.14,
          pelletizerPrototypeEstimatedEnergyKWhPerKgWetPellets:0.0664
        }),
        notes:Object.freeze([
          "Entomo AgroIndustrial protocol reports 1:10 larvae-to-water immersion input (10 L/kg gross input); this is not net water consumption because cooling water, reuse, recirculation and wastewater are unreported.",
          "Wet-mode fractionation reports 0.14 kWh/kg fresh larvae for laboratory steam blanching; commercial-scale transfer is blocked.",
          "Ramdani et al. 2026 reports 0.0664 kWh/kg wet pellets as a calculated estimate, not metered electricity; formulation is a catfish-feed prototype and the preliminary cost excludes labor, maintenance and depreciation.",
          "Grau et al. provides post-harvest labor time for grinding meal but no stage-specific electricity or water consumption.",
          "Duca et al. provides organic-residue pre-processing milling energy, not post-harvest larvae meal grinding or feed pelletizing electricity."
        ]),
        runtimeEligible:false,gameParameterApproved:false
      }),
      economicStudies:evidence.economicStudies||Object.freeze([]),
      observedEnvelope:Object.freeze({
        commercialFarmPerformance:Object.freeze({
          fcr:[1.51,1.63],
          sourceStudies:Object.freeze(["MALANG-BIOWEBCONF-2026","SRAGEN-JIPT-2025","BANJARMASIN-JTERNAK-2025"]),
          interpretation:"Farm production studies only; distinct locations, housing systems, scales and study periods."
        }),
        feedingTrialTreatments:Object.freeze({
          fcr:[1.50,2.245357],
          sourceStudies:Object.freeze(["UDAYANA-BROILER-BSF-2024","UDAYANA-BROILER-BSF-2025","ANDALAS-BROILER-BSF-2026","UB-BROILER-MDBSFM-2025","LITHUANIA-BROILER-BSF-2026","DORPER-SLOW-BROILER-BSF-PRODUCTS-2024","BRAH-LIVE-BSF-BROILER-2025","PERMANA-IPB-BROILER-BSF-ECONOMIC-2024"]),
          interpretation:"Treatment-level trial outcomes; not interchangeable with commercial farm performance and not a runtime target."
        }),
        broilerFeedSharePct:Object.freeze({
          range:[65.69,74.3],
          sourceStudies:Object.freeze(["WESTSUMATRA-JUPET-2026","MALANG-BIOWEBCONF-2026"]),
          interpretation:"Study-specific feed cost shares; not a universal default."
        }),
        westSumatraBepRpPerKg:[17985,19553]
      }),
      limitations:evidence.limitations,
      runtimeEligible:false,gameParameterApproved:false,recipeEligible:false,empiricalObservationsMutated:false
    });
  }

  function buildCrosswalk(catalog){
    if(!Array.isArray(catalog)) throw new TypeError("Commodity catalog must be an array.");
    const seen=new Set();
    const rows=catalog.map(item=>{
      if(!item||!item.id||seen.has(item.id)) throw new Error("Missing or duplicate commodity id.");
      seen.add(item.id);
      const evidence=evidenceByCommodity[item.id]||defaultEvidence;
      const research=researchMap[item.id]||Object.freeze({keys:[],types:[],price:"no_research_mapping"});
      const regionalPriceEvidence=buildRegionalPriceEvidence(root.REAL_ECONOMIC_DATA||{},item.id);
      const regionalSupplyEvidence=buildRegionalSupplyEvidence(root.REAL_ECONOMIC_DATA||{},item.id);
      const historicalRegionalPriceEvidence=buildHistoricalRegionalPriceEvidence(root.REAL_ECONOMIC_DATA||{},item.id);
      const kementanRegionalPriceEvidence=buildKementanRegionalPriceEvidence(root.REAL_ECONOMIC_DATA||{},item.id);
      const annualProductionEvidence=buildAnnualProductionEvidenceTranslation(root.REAL_ECONOMIC_DATA||{},item.id);
      const livestockPriceTranslationPreview=buildKementanLivestockPriceTranslationPreview(root.REAL_ECONOMIC_DATA||{},item.id);
      const utpLivestockCostPerHeadPreview=buildUtpLivestockCostPerHeadPreview(root.REAL_ECONOMIC_DATA||{},item.id,root.AgroUnitEconomics||null);
      const broilerUtpDataset=(root.REAL_ECONOMIC_DATA||{}).utpBroilerBenchmark2024;
      const broilerReported=broilerUtpDataset&&broilerUtpDataset.reported;
      const broilerOriginal=broilerUtpDataset&&broilerUtpDataset.reconciliation&&broilerUtpDataset.reconciliation.earlierSepTable2_10Transcription;
      const broilerCostPerDenominatorHeadPreview=item.id==="ayam_pedaging"&&broilerReported&&
        root.AgroUnitEconomics&&typeof root.AgroUnitEconomics.previewPublishedCostPerDenominatorHead==="function"
        ?Object.freeze({
          status:"source_conflict_preserved",
          laterPublication:root.AgroUnitEconomics.previewPublishedCostPerDenominatorHead({
            sourceId:"BPS-LIVESTOCK-IN-FIGURES-2025-UTP-BROILER",
            sourceLocator:"Table 8.3.10, printed page 123",
            referencePeriod:broilerUtpDataset.referencePeriod,
            denominator:broilerUtpDataset.denominator,
            denominatorHeads:5000,sourceMoneyUnit:"thousand IDR",
            values:{productionValue:broilerReported.productionValueThousandRp,
              productionCost:broilerReported.productionCostThousandRp,
              publishedIncome:broilerReported.publishedIncomeThousandRp,
              feedCost:broilerReported.feedCostThousandRp}
          }),
          originalSepTranscription:broilerOriginal?root.AgroUnitEconomics.previewPublishedCostPerDenominatorHead({
            sourceId:"BPS-SEP-2024-UTP-BROILER-ORIGINAL-TABLE-2.10",
            sourceLocator:"BPS SEP 2024 Table 2.10, printed page 24; original PDF text transcription",
            referencePeriod:broilerUtpDataset.referencePeriod,
            denominator:broilerUtpDataset.denominator,
            denominatorHeads:5000,sourceMoneyUnit:"thousand IDR",
            values:{productionValue:broilerOriginal.productionValueThousandRp,
              productionCost:broilerOriginal.productionCostThousandRp,
              publishedIncome:broilerOriginal.publishedIncomeThousandRp}
          }):null,
          runtimeEligible:false,gameCostParameterApproved:false
        }):null;
      const utpCropBenchmarkDataset=(root.REAL_ECONOMIC_DATA||{}).utpCropBenchmarks2024;
      const utlOilPalmBenchmarkDataset=(root.REAL_ECONOMIC_DATA||{}).utlOilPalmBenchmark2024||null;
      const utlOilPalmCostTranslationPreview=item.id==="kelapa_sawit"?buildUtlOilPalmCostTranslationPreview(utlOilPalmBenchmarkDataset):null;
      const utpCropBenchmarkEvidence=utpCropBenchmarkDataset&&utpCropBenchmarkDataset.records
        ?utpCropBenchmarkDataset.records[item.id]||null:null;
      const regionalCostDriverEvidence=buildRegionalCostDriverEvidence(root.REAL_ECONOMIC_DATA||{},item.id);
      const translationEngine=root.AgroEconomicPriceTranslation||null;
      const translatedProducerGameBandPreview=kementanRegionalPriceEvidence&&kementanRegionalPriceEvidence.translationEligibility!==false?buildGameTranslationPreview(kementanRegionalPriceEvidence,item,translationEngine):null;
      const translatedGameBandPreview=buildGameTranslationPreview(regionalPriceEvidence,item,translationEngine);
      const economicsRegistry=typeof COMMODITY_ECONOMICS!=="undefined"?COMMODITY_ECONOMICS:{};
      const economicsEvidence=research.economicsKey&&economicsRegistry[research.economicsKey]
        ?economicsRegistry[research.economicsKey].sourceEvidence||null:null;
      const ownerBenchmark=item.id==="kelapa"&&typeof DATA!=="undefined"?Object.freeze({
        source:"owner_supplied_real_business_reference",
        protectedFromResearchTranslation:true,
        wholeCoconutRetailPrice:DATA.wholePrice,
        farmerPurchasePrice:DATA.buyFromFarmer,
        harvestLaborPerCoconut:DATA.laborPerFruit,
        esKelapaPricePerGlass:DATA.es.price,
        glassesPerCoconut:DATA.es.glassesPerCoconut,
        ice:Object.freeze({price:DATA.shop.iceKarung.price,portions:DATA.shop.iceKarung.portions}),
        syrup:Object.freeze({price:DATA.shop.sugarBloc.price,portions:DATA.shop.sugarBloc.portions,volume:"approximately 1 L"}),
        cupPack:Object.freeze({price:DATA.shop.cupPack.price,pieces:DATA.shop.cupPack.pcs}),
        refrigerator:Object.freeze({price:DATA.shop.fridge.price,capacity:DATA.shop.fridge.capacity}),
        ownerExample:Object.freeze({inventoryQuantity:200,inventoryValue:700000,separateHarvestLaborTotal:50000,
          reconciliationStatus:"not_reconciled_with_500_IDR_per_coconut_times_200_quantity"}),
        noCoconutMilkInOwnerReference:true,
        ownerRealBusinessDoesNotSellThroughTengkulak:true,
        costSeparation:Object.freeze(["coconut inventory","harvest labor","ice","syrup","cups","water"]),
        protectedStatus:"do_not_modify_without_explicit_owner_authorization"
      }):null;
      const marketReferenceApi=root.AgroMarketReferences||null;
      const marketStageEvidence=marketReferenceApi&&typeof marketReferenceApi.getObservations==="function"
        ?marketReferenceApi.getObservations(item.id):[];
      const marketStageEvidenceSummary=Object.freeze({
        count:marketStageEvidence.length,
        ownerVerifiedCount:marketStageEvidence.filter(row=>row.evidenceStatus==="owner_verified_field_price").length,
        officialObservationCount:marketStageEvidence.filter(row=>row.evidenceStatus==="official_observation"||row.evidenceStatus==="official_historical_observation"||row.evidenceStatus==="official_reference").length,
        gameParameterCount:marketStageEvidence.filter(row=>row.evidenceStatus==="game_parameter").length,
        derivedFallbackCount:marketStageEvidence.filter(row=>row.evidenceStatus==="derived_regional_fallback").length,
        missingStageCount:marketStageEvidence.filter(row=>row.evidenceStatus==="missing"||row.value===null).length
      });
      const sourceKeys=Array.from(new Set(evidence.sourceKeys.concat(research.keys||[])));
      const sourceKeyIntegrity=sourceKeys.every(key=>Object.prototype.hasOwnProperty.call(root.REAL_ECONOMIC_DATA||{},key));
      const hasPriceReference=!!research.price&&!research.price.startsWith("no_comparable")&&research.price!=="no_research_mapping";
      const hasAnyResearch=sourceKeys.length>0||!!economicsEvidence;
      const effectiveEmpiricalEvidenceStatus=hasPriceReference?"empirical_reference_available":hasAnyResearch?"partial_empirical_reference":"butuh_riset_lanjutan";
      const anchor=Number(item.basePrice);
      const unitReference=item.marketUnitReference&&typeof item.marketUnitReference==="object"?item.marketUnitReference:null;
      const unitEvidence=unitReference?Object.freeze({
        unit:unitReference.unit||null,
        productForm:unitReference.productForm||null,
        status:unitReference.status||item.marketUnitStatus||"unknown",
        source:unitReference.source||null,
        period:unitReference.period||null,
        evidenceLinks:Object.freeze(Array.isArray(unitReference.evidenceLinks)?unitReference.evidenceLinks.slice():[])
      }):null;
      const unitApi=root.AgroCommodityUnits||null;
      const quantityContract=unitApi&&typeof unitApi.getQuantityContract==="function"
        ?unitApi.getQuantityContract(item.id):null;
      const agronomyRegistry=unitApi&&unitApi.agronomyProductionUnitRegistry
        ?unitApi.agronomyProductionUnitRegistry:{};
      const agronomyEvidence=agronomyRegistry[item.id]||null;
      const livestockEnterpriseCensusApi=root.AgroLivestockCostStructure||null;
      const livestockEnterpriseCensusEvidence=livestockEnterpriseCensusApi&&typeof livestockEnterpriseCensusApi.getEnterpriseCensusEvidenceForCommodity==="function"
        ?livestockEnterpriseCensusApi.getEnterpriseCensusEvidenceForCommodity(item.id):null;
      const livestockCostStructureApi=root.AgroLivestockCostStructure||null;
      const broilerAcademicEvidence=item.id==="ayam_pedaging"&&livestockCostStructureApi&&typeof livestockCostStructureApi.getBroilerAcademicEvidence==="function"
        ?livestockCostStructureApi.getBroilerAcademicEvidence():null;
      const kementanPusdatinLivestockPricePreview=buildKementanPusdatinLivestockPricePreview(root.REAL_ECONOMIC_DATA||{},item.id);
      const bpsVannameiDataset=(root.REAL_ECONOMIC_DATA||{}).bpsSumenepVannameiAquaculture2024;
      const bpsVannameiRecord=bpsVannameiDataset&&bpsVannameiDataset.records&&bpsVannameiDataset.records[item.id];
      const vannameiLocalOutputValuationEvidence=bpsVannameiRecord?Object.freeze({
        sourceKey:"bpsSumenepVannameiAquaculture2024",geography:bpsVannameiDataset.geography,
        referenceYear:bpsVannameiDataset.referenceYear,productionTon:bpsVannameiRecord.productionTon,
        productionValueMillionRp:bpsVannameiRecord.productionValueMillionRp,
        weightedAveragePriceRpKg:bpsVannameiRecord.weightedAveragePriceRpKg,
        derivedAudit:Object.freeze(Object.assign({},bpsVannameiDataset.derivedAudit)),
        priceMeaning:"local_output_value_weighted_average_not_verified_transaction_price",
        runtimeEligible:false,gameParameterApproved:false,source:bpsVannameiDataset.source.url,
        sourceLocator:bpsVannameiDataset.source.sourceLocator
      }):null;
      const broilerAcademicTranslationPreview=broilerAcademicEvidence
        ?buildBroilerAcademicTranslationPreview(broilerAcademicEvidence,root.AgroUnitEconomics||null,root.REAL_ECONOMIC_DATA&&root.REAL_ECONOMIC_DATA.bsfProcessingUtilityBenchmark||null,root.AgroStaff||null):null;
      const livestockCostStructureEvidence=livestockCostStructureApi&&typeof livestockCostStructureApi.getProfileForCommodity==="function"
        ?livestockCostStructureApi.getProfileForCommodity(item.id):null;
      const livestockCostCompositionPreview=livestockCostStructureEvidence&&root.AgroUnitEconomics&&
        typeof root.AgroUnitEconomics.previewPublishedCostShareIndex==="function"
        ?root.AgroUnitEconomics.previewPublishedCostShareIndex(livestockCostStructureEvidence):null;
      const livestockEnterpriseCostProfile=livestockEnterpriseCensusEvidence&&livestockEnterpriseCensusEvidence.costProfile
        ?livestockEnterpriseCensusEvidence.costProfile:null;
      const livestockEnterpriseCostCompositionPreview=livestockEnterpriseCostProfile&&root.AgroUnitEconomics&&
        typeof root.AgroUnitEconomics.previewPublishedCostShareIndex==="function"
        ?root.AgroUnitEconomics.previewPublishedCostShareIndex(livestockEnterpriseCostProfile):null;
      const dairyEnterpriseCostData=item.id==="sapi_perah"&&livestockCostStructureApi
        ?livestockCostStructureApi.dairyEnterprise2025:null;
      const dairyCostShares=dairyEnterpriseCostData&&dairyEnterpriseCostData.reportedCostSharesPct
        ?dairyEnterpriseCostData.reportedCostSharesPct:null;
      const dairyEnterpriseCostCompositionPreview=dairyCostShares&&root.AgroUnitEconomics&&
        typeof root.AgroUnitEconomics.previewPublishedCostShareIndex==="function"
        ?root.AgroUnitEconomics.previewPublishedCostShareIndex({
          sourceId:dairyEnterpriseCostData.sourceId,sourceLocator:dairyEnterpriseCostData.sourceLocator,
          reportedTotalPercent:dairyCostShares.reportedSum,
          costSharesPct:{feed:dairyCostShares.feed,wages:dairyCostShares.wages,other:dairyCostShares.other,
            electricityWater:dairyCostShares.electricityWater,medicines:dairyCostShares.medicines,
            fuelLubricants:dairyCostShares.fuelLubricants}
        }):null;
      const gamePricePreviewAvailable=!!(translatedProducerGameBandPreview||translatedGameBandPreview);
      const researchTranslationArtifactAvailable=!!(
        (annualProductionEvidence&&annualProductionEvidence.length) ||
        utpCropBenchmarkEvidence || utpLivestockCostPerHeadPreview ||
        broilerAcademicTranslationPreview || utlOilPalmCostTranslationPreview ||
        livestockCostStructureEvidence || livestockEnterpriseCensusEvidence ||
        kementanPusdatinLivestockPricePreview
      );
      const translationWorkStatus=gamePricePreviewAvailable
        ?"game_price_translation_preview_available"
        :researchTranslationArtifactAvailable
          ?"research_to_model_translation_preview_available"
          :hasAnyResearch
            ?"research_mapped_translation_pending"
            :"research_gap";
      return Object.freeze({
        commodityId:item.id,name:item.name,category:item.category,
        gameAnchorPrice:Number.isFinite(anchor)&&anchor>0?anchor:null,
        gameAnchorStatus:item.id==="kelapa"?"owner_defined_game_parameter":"legacy_game_anchor_requires_independent_review",
        gameBoundsStatus:item.marketBoundsStatus||"unknown",
        empiricalEvidenceStatus:effectiveEmpiricalEvidenceStatus,sourceKeys:Object.freeze(sourceKeys),
        researchEvidenceTypes:Object.freeze((research.types||[]).slice()),
        sourceKeyIntegrity,
        priceEvidenceStatus:research.price||"no_research_mapping",
        priceEvidenceStages:Object.freeze((research.stage||[]).slice()),
        commodityEconomicsEvidence:economicsEvidence?Object.freeze(Object.assign({},economicsEvidence)):null,
        marketStageEvidence:Object.freeze(marketStageEvidence.map(row=>Object.freeze(Object.assign({},row)))),
        marketStageEvidenceSummary,
        protectedOwnerBenchmark:item.id==="kelapa",
        ownerBenchmark,
        regionalPriceEvidence,
        regionalSupplyEvidence,
        historicalRegionalPriceEvidence,
        kementanRegionalPriceEvidence,
        annualProductionEvidence,
        livestockPriceTranslationPreview,
        utpLivestockCostPerHeadPreview,
        kementanPusdatinLivestockPricePreview,
        vannameiLocalOutputValuationEvidence,
        utpCropBenchmarkEvidence:utpCropBenchmarkEvidence?Object.freeze(Object.assign({},utpCropBenchmarkEvidence,{source:utpCropBenchmarkDataset.sourceUrl,sourceRecordId:utpCropBenchmarkDataset.sourceRecordId||null,sourceClaimId:utpCropBenchmarkEvidence.sourceClaimId||null,publisher:utpCropBenchmarkDataset.publisher,period:utpCropBenchmarkDataset.period,geography:utpCropBenchmarkDataset.geography,unitType:utpCropBenchmarkDataset.unitType,sourceStatus:utpCropBenchmarkDataset.sourceStatus,runtimePriceApplied:false,gamePriceTranslationAllowed:false})):null,
        utpCostScalePreview:utpCropBenchmarkEvidence?buildUtpCostScalePreview(item,utpCropBenchmarkEvidence,utpCropBenchmarkDataset):null,
         utlOilPalmCostTranslationPreview,
        utpBroilerCostPerDenominatorHeadPreview:broilerCostPerDenominatorHeadPreview,
        broilerAcademicEvidence:broilerAcademicEvidence?Object.freeze(broilerAcademicEvidence):null,
        broilerAcademicTranslationPreview,
        livestockCostStructureEvidence:livestockCostStructureEvidence?Object.freeze(livestockCostStructureEvidence):null,
        livestockCostCompositionPreview,
        livestockEnterpriseCensusEvidence:livestockEnterpriseCensusEvidence?Object.freeze(livestockEnterpriseCensusEvidence):null,
        livestockEnterpriseCostCompositionPreview,
        dairyEnterpriseCostCompositionPreview,
        livestockDairyEnterpriseEvidence:item.id==="sapi_perah"?(root.REAL_ECONOMIC_DATA||{}).livestockDairyEnterprise2025||null:null,
        translatedProducerGameBandPreview,
        regionalCostDriverEvidence,
        translatedGameBandPreview,
        regionalPriceFactorCount:regionalPriceEvidence?regionalPriceEvidence.exactRegionalObservationCount:0,
        regionalPriceTranslationStatus:regionalPriceEvidence?regionalPriceEvidence.gameTranslationStatus:"no_comparable_regional_price_series",
        regionalPriceDrivers:Object.freeze(REGIONAL_PRICE_DRIVER_CANDIDATES.slice()),
        regionalPriceDriverAttributionStatus:"not_causally_decomposed_requires_cost_supply_demand_and_route_evidence",
        empiricalUnit:evidence.unit,marketStage:evidence.marketStage,period:evidence.period,
        marketUnitStatus:item.marketUnitStatus||"butuh_riset_lanjutan",
        marketUnitEvidence:unitEvidence,
        quantityContract:quantityContract?Object.freeze(Object.assign({},quantityContract)):null,
        quantityScaleStatus:item.quantityScaleStatus||"unconverted_legacy_simulation_index",
        agronomyEvidenceStatus:item.agronomyEvidenceStatus||"butuh_riset_lanjutan",
        agronomyProductionEvidence:agronomyEvidence?Object.freeze(Object.assign({},agronomyEvidence)):null,
        translationReady:false,
        translationWorkStatus,
        gamePricePreviewAvailable,
        researchTranslationArtifactAvailable,
        blockingReason:"Independent game anchor approval plus like-for-like verified price observations and unit calibration are required.",
        note:evidence.note
      });
    });
    const runtimeIds=new Set(rows.map(row=>row.commodityId));
    const utpCropRecords=(root.REAL_ECONOMIC_DATA||{}).utpCropBenchmarks2024?.records||{};
    const unmappedUtpCropDataset=(root.REAL_ECONOMIC_DATA||{}).utpCropBenchmarks2024||{};
    const unmappedUtpCropRecords=Object.entries(utpCropRecords)
      .filter(([commodityId])=>!runtimeIds.has(commodityId))
      .map(([commodityId,record])=>{
        const previewItem={id:commodityId,areaM2:4,yieldQty:null,yieldUnit:null};
        const costScalePreview=buildUtpCostScalePreview(previewItem,record,unmappedUtpCropDataset);
        const costCompositionPreview=record.costSharesPct&&root.AgroUnitEconomics&&
          typeof root.AgroUnitEconomics.previewPublishedCostShareIndex==="function"
          ?root.AgroUnitEconomics.previewPublishedCostShareIndex({
            sourceId:unmappedUtpCropDataset.sourceRecordId||"BPS-SEP-2024-UTP-CROP-COST",
            sourceLocator:"Table "+record.table+", printed page "+record.printedPage,
            reportedTotalPercent:record.reportedTotalPercent,
            costSharesPct:record.costSharesPct
          }):null;
        return Object.freeze({commodityId,sourceKey:"utpCropBenchmarks2024",
          sourceTable:record.table,productForm:record.productForm,denominator:record.denominator,
          unitType:"UTP",period:"2024",runtimeMappingStatus:record.runtimeMappingStatus,
          runtimePriceApplied:false,gamePriceTranslationAllowed:false,runtimeEligible:false,
          costScalePreview,costCompositionPreview,
          blockingReason:"Source product form has no exact dedicated runtime ID; preserve as research-only and do not merge into a generic commodity.",
          source:unmappedUtpCropDataset.sourceUrl,record:Object.freeze(record)});
      });
    const unmappedResearchRecords=Object.entries((root.REAL_ECONOMIC_DATA||{}).kementanProducerPrices2024?.records||{})
      .filter(([commodityId])=>!runtimeIds.has(commodityId))
      .map(([commodityId,record])=>Object.freeze({commodityId,sourceKey:"kementanProducerPrices2024",
        sourceTable:record.table,productForm:record.productForm,unit:record.unit||((root.REAL_ECONOMIC_DATA||{}).kementanProducerPrices2024.unit),
        nationalReference:record.national[record.years.indexOf(2024)],
        exactRegionalObservationCount:record.values.reduce((count,values)=>count+(typeof values[record.years.indexOf(2024)]==="number"?1:0),0),
        runtimeMappingStatus:"unmapped_runtime_id",
        translationEligibility:false,
        blockingReason:"No matching runtime commodity ID; do not create or rename runtime IDs without owner-approved inventory/save migration.",
        source:(root.REAL_ECONOMIC_DATA||{}).kementanProducerPrices2024.source.url,
        record:Object.freeze(record)}));
    return Object.freeze({schemaVersion:2,commodityCount:rows.length,translationReadyCount:rows.filter(row=>row.translationReady===true).length,
      translationWorkSummary:Object.freeze({
        researchProfileMappedCommodityCount:rows.filter(row=>row.researchEvidenceTypes.length>0).length,
        sourceKeyLinkedCommodityCount:rows.filter(row=>row.sourceKeyIntegrity&&row.sourceKeys.length>0).length,
        sourceKeyUnlinkedCommodityIds:Object.freeze(rows.filter(row=>row.sourceKeys.length===0||!row.sourceKeyIntegrity).map(row=>row.commodityId)),
        sourceKeyUnlinkedCommodityDetails:Object.freeze(rows.filter(row=>row.sourceKeys.length===0||!row.sourceKeyIntegrity).map(row=>Object.freeze({commodityId:row.commodityId,sourceKeys:row.sourceKeys,missingKeys:row.sourceKeys.filter(key=>!Object.prototype.hasOwnProperty.call(root.REAL_ECONOMIC_DATA||{},key)),researchEvidenceTypes:row.researchEvidenceTypes}))),
        researchProfileUnmappedCommodityIds:Object.freeze(rows.filter(row=>row.researchEvidenceTypes.length===0).map(row=>row.commodityId)),
        researchToModelPreviewCommodityCount:rows.filter(row=>row.researchTranslationArtifactAvailable).length,
        gamePricePreviewCommodityCount:rows.filter(row=>row.gamePricePreviewAvailable).length,
        ownerApprovalPendingCommodityCount:rows.filter(row=>row.gamePricePreviewAvailable&&row.translationReady!==true).length,
        researchGapCommodityCount:rows.filter(row=>row.translationWorkStatus==="research_gap").length,
        fullyValidatedTier1To4CommodityCount:rows.filter(row=>row.tier1To4ValidationStatus==="validated").length
      }),
      unmappedResearchRecords:Object.freeze(unmappedResearchRecords),
      utpCropBenchmarkRecordCount:Object.keys(utpCropRecords).length,
      annualProductionEvidenceCommodityCount:rows.filter(row=>row.annualProductionEvidence.length>0).length,
      priceEvidenceCommodityCount:rows.filter(row=>row.priceEvidenceStatus!=="no_comparable_price_observation").length,
      priceEvidenceMissingCommodityIds:Object.freeze(rows.filter(row=>row.priceEvidenceStatus==="no_comparable_price_observation").map(row=>row.commodityId)),
      annualProductionEvidenceRecordCount:rows.reduce((sum,row)=>sum+row.annualProductionEvidence.length,0),
      annualProductionEvidenceRows:Object.freeze(rows.filter(row=>row.annualProductionEvidence.length>0).map(row=>Object.freeze({commodityId:row.commodityId,records:row.annualProductionEvidence}))),
      livestockCostStructureProfileCount:Object.keys((root.REAL_ECONOMIC_DATA||{}).livestockCostStructure2024?.records||{}).length,
      livestockCostStructureMappedCommodityCount:rows.filter(row=>row.livestockCostStructureEvidence).length,
      livestockEnterpriseCensusEvidenceCommodityCount:rows.filter(row=>row.livestockEnterpriseCensusEvidence).length,
      livestockEnterpriseCensus2023:(root.REAL_ECONOMIC_DATA||{}).livestockEnterpriseCensus2023||null,
      livestockEnterpriseCensus2024Methodology:(root.REAL_ECONOMIC_DATA||{}).livestockEnterpriseCensus2024Methodology||null,
      livestockEnterpriseCensus2025:(root.REAL_ECONOMIC_DATA||{}).livestockEnterpriseCensus2025||null,
      livestockDairyEnterprise2025:(root.REAL_ECONOMIC_DATA||{}).livestockDairyEnterprise2025||null,
      livestockEnterpriseCostProfileMappedCommodityCount:rows.filter(row=>row.livestockEnterpriseCensusEvidence?.costProfile).length,
      utpCropBenchmarkMappedRecordCount:rows.filter(row=>row.utpCropBenchmarkEvidence).length,
      utpCostScalePreviewCount:rows.filter(row=>row.utpCostScalePreview).length,
      utpBroilerCostPerDenominatorHeadPreviewCount:rows.filter(row=>row.utpBroilerCostPerDenominatorHeadPreview).length,
      utpCostScalePreviewCommodityIds:Object.freeze(rows.filter(row=>row.utpCostScalePreview).map(row=>row.commodityId)),
      unmappedUtpCropRecords:Object.freeze(unmappedUtpCropRecords),
      unmappedUtpCropRecordCount:unmappedUtpCropRecords.length,
      unmappedResearchRecordCount:unmappedResearchRecords.length,
      unmappedResearchObservationCount:unmappedResearchRecords.reduce((sum,row)=>sum+row.exactRegionalObservationCount,0),
      researchProfileCount:rows.filter(x=>Object.prototype.hasOwnProperty.call(researchMap,x.commodityId)).length,
      sourceKeyIntegrityFailureCount:rows.filter(x=>!x.sourceKeyIntegrity).length,
      regionalPriceEvidenceCommodityCount:rows.filter(x=>x.regionalPriceEvidence).length,
      regionalPriceObservationCount:rows.reduce((sum,x)=>sum+x.regionalPriceFactorCount,0),
      historicalRegionalPriceEvidenceCommodityCount:rows.filter(x=>x.historicalRegionalPriceEvidence).length,
      historicalRegionalPriceObservationCount:rows.reduce((sum,x)=>sum+(x.historicalRegionalPriceEvidence?x.historicalRegionalPriceEvidence.exactRegionalObservationCount:0),0),
      kementanRegionalPriceCommodityCount:rows.filter(x=>x.kementanRegionalPriceEvidence).length,
      kementanRegionalPriceObservationCount:rows.reduce((sum,x)=>sum+(x.kementanRegionalPriceEvidence?x.kementanRegionalPriceEvidence.exactRegionalObservationCount:0),0),
      regionalCostDriverEvidenceCommodityCount:rows.filter(x=>x.regionalCostDriverEvidence.fuel||x.regionalCostDriverEvidence.toll).length,
      regionalFuelProvinceRecordCount:rows[0]?rows[0].regionalCostDriverEvidence.fuel?.provinceRecordCount||0:0,
      officialTollSegmentEvidenceCount:rows[0]?rows[0].regionalCostDriverEvidence.toll?.segmentCount||0:0,
      regionalSupplyCommodityCount:rows.filter(x=>x.regionalSupplyEvidence.length>0).length,
      regionalSupplySeriesCount:rows.reduce((sum,x)=>sum+x.regionalSupplyEvidence.length,0),
      regionalSupplyObservationCount:rows.reduce((sum,x)=>sum+x.regionalSupplyEvidence.reduce((n,s)=>n+s.observationCount,0),0),
      marketStageEvidenceCount:rows.reduce((sum,x)=>sum+x.marketStageEvidenceSummary.count,0),
      ownerVerifiedPriceEvidenceCount:rows.reduce((sum,x)=>sum+x.marketStageEvidenceSummary.ownerVerifiedCount,0),
      marketStageOfficialObservationCount:rows.reduce((sum,x)=>sum+x.marketStageEvidenceSummary.officialObservationCount,0),
      priceEvidenceCount:rows.filter(x=>x.priceEvidenceStatus!=="no_comparable_price_observation"&&x.priceEvidenceStatus!=="no_comparable_species_specific_price_or_output"&&x.priceEvidenceStatus!=="no_research_mapping").length,
      evidenceAvailableCount:rows.filter(x=>x.empiricalEvidenceStatus==="empirical_reference_available").length,
      partialEvidenceCount:rows.filter(x=>x.empiricalEvidenceStatus==="partial_empirical_reference").length,
      researchGapCount:rows.filter(x=>x.empiricalEvidenceStatus==="butuh_riset_lanjutan").length,
      marketUnitReferenceCount:rows.filter(x=>x.marketUnitEvidence).length,
      missingMarketUnitReferenceCount:rows.filter(x=>!x.marketUnitEvidence).length,
      agronomyProductionUnitReferenceCount:rows.filter(x=>x.agronomyProductionEvidence).length,
      physicalInventoryConversionEnabledCount:rows.filter(x=>x.quantityContract&&x.quantityContract.conversionStatus==="verified"&&Number.isFinite(x.quantityContract.conversionFactor)&&x.quantityContract.conversionFactor>0).length,
      rows:Object.freeze(rows)});
  }
  function translateEvidenceBackedParameter(evidence,design){
    const translator=root.AgroEconomicPriceTranslation;
    if(!translator||typeof translator.translateEvidenceToGameParameter!=="function") throw new Error("Existing economic price translator with generic evidence calibration is required.");
    return translator.translateEvidenceToGameParameter(evidence,design);
  }
  const catalog=typeof COMMODITIES!=="undefined"&&Array.isArray(COMMODITIES)?COMMODITIES:[];
  const api=Object.freeze({buildCrosswalk,buildRegionalPriceEvidence,buildHistoricalRegionalPriceEvidence,buildKementanRegionalPriceEvidence,buildKementanLivestockPriceTranslationPreview,buildKementanPusdatinLivestockPricePreview,buildUtpLivestockCostPerHeadPreview,buildRegionalSupplyEvidence,buildRegionalCostDriverEvidence,buildGameTranslationPreview,translateEvidenceBackedParameter,defaultEvidence,
    evidenceByCommodity:Object.freeze(evidenceByCommodity),researchMap,regionalPriceDriverCandidates:REGIONAL_PRICE_DRIVER_CANDIDATES,
    snapshot:catalog.length?buildCrosswalk(catalog):null});
  root.AgroCommodityEvidenceCrosswalk=api;
  if(typeof module!=="undefined"&&module.exports) module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
