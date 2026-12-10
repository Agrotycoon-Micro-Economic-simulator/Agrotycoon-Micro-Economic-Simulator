// Katalog simulasi 60 komoditas. basePrice adalah jangkar harga produsen/pasar awal game,
// bukan harga real-time. Rentang bawah-atas dan kecepatan fluktuasi dibedakan menurut karakter sektor.
const MARKET_PRICE_PROFILES=Object.freeze({
 pangan:{floor:0.72,ceiling:1.42,elasticity:0.075,dailyMove:0.07,volatility:"low_to_medium"},
 hortikultura:{floor:0.52,ceiling:1.82,elasticity:0.12,dailyMove:0.14,volatility:"high_perishable"},
 perkebunan:{floor:0.68,ceiling:1.48,elasticity:0.07,dailyMove:0.065,volatility:"medium_cycle"},
 buah:{floor:0.58,ceiling:1.68,elasticity:0.105,dailyMove:0.12,volatility:"high_perishable"},
 rempah:{floor:0.62,ceiling:1.62,elasticity:0.09,dailyMove:0.10,volatility:"medium_high"},
 peternakan:{floor:0.76,ceiling:1.38,elasticity:0.07,dailyMove:0.065,volatility:"medium_biological"},
 perikanan:{floor:0.55,ceiling:1.72,elasticity:0.13,dailyMove:0.15,volatility:"high_perishable"},
 industri:{floor:0.78,ceiling:1.36,elasticity:0.06,dailyMove:0.05,volatility:"low_to_medium"}
});
const COMMODITIES=[
["kelapa","Kelapa","perkebunan",1080,20,3500,60000,"pohon"],
["jagung","Jagung","pangan",100,1.72,5992,4594,"tanaman"],
["padi","Padi","pangan",110,5000,6500,4200000,"tanaman"],
["bawang_merah","Bawang Merah","hortikultura",65,900,18000,8500000,"tanaman"],
["bawang_putih","Bawang Putih","hortikultura",120,700,28000,12000000,"tanaman"],
["cabai_merah","Cabai Merah","hortikultura",100,2.36,27810,24310,"tanaman"],
["cabai_rawit","Cabai Rawit","hortikultura",100,1000,26000,8500000,"tanaman"],
["tomat","Tomat","hortikultura",75,1800,7000,5000000,"tanaman"],
["kentang","Kentang","hortikultura",110,1800,11000,10000000,"tanaman"],
["ubi_kayu","Ubi Kayu","pangan",240,9000,3000,4500000,"tanaman"],
["ubi_jalar","Ubi Jalar","pangan",120,5000,5000,4000000,"tanaman"],
["kedelai","Kedelai","pangan",95,1600,9000,4500000,"tanaman"],
["kacang_tanah","Kacang Tanah","pangan",100,1800,12000,5000000,"tanaman"],
["kacang_hijau","Kacang Hijau","pangan",70,1000,15000,4000000,"tanaman"],
["kacang_panjang","Kacang Panjang","hortikultura",55,2000,9000,5000000,"tanaman"],
["mentimun","Mentimun","hortikultura",55,2500,6000,4500000,"tanaman"],
["terong","Terong","hortikultura",75,2200,7000,5000000,"tanaman"],
["bayam","Bayam","hortikultura",30,1200,8000,3000000,"tanaman"],
["kangkung","Kangkung","hortikultura",25,1500,6000,2500000,"tanaman"],
["sawi","Sawi","hortikultura",45,1800,7000,3500000,"tanaman"],
["kubis","Kubis","hortikultura",100,3500,5000,6000000,"tanaman"],
["wortel","Wortel","hortikultura",100,2500,7000,6000000,"tanaman"],
["jahe","Jahe","rempah",240,2200,18000,9000000,"tanaman"],
["kunyit","Kunyit","rempah",240,3500,9000,6500000,"tanaman"],
["lengkuas","Lengkuas","rempah",240,3000,7000,5500000,"tanaman"],
["serai","Serai","rempah",120,4000,5000,4000000,"tanaman"],
["tebu","Tebu","perkebunan",300,60000,1200,15000000,"tanaman"],
["kopi","Kopi","perkebunan",1095,900,45000,18000000,"pohon"],
["kakao","Kakao","perkebunan",900,1200,32000,14000000,"pohon"],
["teh","Teh","perkebunan",730,2200,12000,10000000,"pohon"],
["karet","Karet","perkebunan",1825,1200,15000,12000000,"pohon"],
["kelapa_sawit","Kelapa Sawit","perkebunan",1095,1800,2500,8000000,"pohon"],
["pisang","Pisang","buah",270,250,18000,6000000,"pohon"],
["pepaya","Pepaya","buah",240,1800,5000,5000000,"pohon"],
["mangga","Mangga","buah",1095,250,15000,8000000,"pohon"],
["durian","Durian","buah",1825,100,65000,25000000,"pohon"],
["alpukat","Alpukat","buah",1095,250,25000,12000000,"pohon"],
["jeruk","Jeruk","buah",900,800,12000,9000000,"pohon"],
["nanas","Nanas","buah",180,25000,5000,9000000,"tanaman"],
["semangka","Semangka","buah",90,12000,5000,7000000,"tanaman"],
["melon","Melon","buah",85,10000,12000,10000000,"tanaman"],
["stroberi","Stroberi","buah",120,15000,35000,18000000,"tanaman"],
["vanili","Vanili","rempah",730,500,120000,25000000,"pohon"],
["lada","Lada","rempah",730,1000,55000,18000000,"pohon"],
["kapas","Kapas","industri",180,1500,12000,6500000,"tanaman"],
["tembakau","Tembakau","industri",120,1800,25000,10000000,"tanaman"],
["ayam_pedaging","Ayam Pedaging","peternakan",35,100,38000,2200000,"ternak"],
["ayam_petelur","Ayam Petelur","peternakan",150,180,2500,4500000,"ternak"],
["bebek","Bebek","peternakan",120,150,3000,4000000,"ternak"],
["kambing","Kambing","peternakan",240,1,1800000,1200000,"ternak"],
["sapi_potong","Sapi Potong","peternakan",540,1,18000000,9000000,"ternak"],
["sapi_perah","Sapi Perah","peternakan",540,1,25000,15000000,"ternak"],
["domba","Domba","peternakan",240,1,1600000,1000000,"ternak"],
["lele","Lele","perikanan",90,500,26000,4500000,"kolam"],
["nila","Nila","perikanan",120,400,32000,5000000,"kolam"],
["gurami","Gurami","perikanan",240,200,45000,8000000,"kolam"],
["udang_vaname","Udang Vaname","perikanan",100,300,70000,12000000,"kolam"],
["patin","Patin","perikanan",180,300,28000,5500000,"kolam"],
["madu","Lebah Madu","peternakan",180,15,85000,3500000,"koloni"],
["jamur_tiram","Jamur Tiram","hortikultura",45,800,16000,5000000,"rak"]
].map(([id,name,category,growDays,yieldQty,basePrice,setupCost,unitType])=>{const profile=MARKET_PRICE_PROFILES[category]||MARKET_PRICE_PROFILES.pangan;return {id,name,category,growDays,yieldQty,basePrice,marketFloor:Math.max(1,Math.floor(basePrice*profile.floor)),marketCeiling:Math.max(2,Math.ceil(basePrice*profile.ceiling)),marketPrice:basePrice,marketElasticity:profile.elasticity,marketDailyMoveLimit:profile.dailyMove,marketVolatility:profile.volatility,marketBoundsStatus:"game_balance_band",marketBoundsMethod:"Rentang internal berbasis jangkar basePrice dan profil volatilitas sektor; bukan kutipan harga real-time.",setupCost,unitType,seedCost:Math.round(setupCost*.65),careCost:Math.round(setupCost*.35),risk:["hortikultura","pangan"].includes(category)?"sedang":"sedang"};});
// Agronomi: luas dan hasil spesifik, bukan satu luas generik untuk semua komoditas.
const AGRONOMY_PROFILES={
 kelapa:{areaM2:64,plantsPerUnit:1,spacing:"8 × 8 m",yieldQty:20,yieldUnit:"buah/pohon/siklus",note:"Kelapa tahunan; sekitar 156 pohon/ha pada jarak 8 × 8 m."},
 jagung:{areaM2:4,plantsPerUnit:26,spacing:"70–80 × 20 cm; modul lahan 4 m²",yieldQty:1.72,yieldUnit:"kg pipilan kering/modul 4 m²"},
 bawang_merah:{areaM2:4,plantsPerUnit:100,spacing:"15–20 × 15–20 cm; modul 4 m²",yieldQty:3.2,yieldUnit:"kg umbi/modul 4 m²",note:"Hasil model awal 8 t/ha; perlu kalibrasi varietas dan musim."},
 bawang_putih:{areaM2:4,plantsPerUnit:180,spacing:"sekitar 15 × 10 cm; modul 4 m²",yieldQty:2.4,yieldUnit:"kg umbi/modul 4 m²",note:"Hasil model awal 6 t/ha; perlu validasi lokal."},
 ubi_jalar:{areaM2:4,plantsPerUnit:13,spacing:"sekitar 100 × 25–30 cm; modul 4 m²",yieldQty:12,yieldUnit:"kg umbi/modul 4 m²",note:"Hasil model awal 30 t/ha; perlu validasi varietas."},
 ubi_kayu:{areaM2:4,plantsPerUnit:5,spacing:"sekitar 100 × 80 cm; modul 4 m²",yieldQty:16,yieldUnit:"kg umbi/modul 4 m²",note:"Hasil model awal 40 t/ha; perlu validasi varietas."},
 cabai_merah:{areaM2:4,plantsPerUnit:12,spacing:"sekitar 60–70 × 50–60 cm; modul 4 m²",yieldQty:2.36,yieldUnit:"kg/modul 4 m²"},
 cabai_rawit:{areaM2:4,plantsPerUnit:12,spacing:"sekitar 60–70 × 50–60 cm; modul 4 m²",yieldQty:2,yieldUnit:"kg/modul 4 m²"},
 durian:{areaM2:100,spacing:"10 × 10 m",yieldQty:100,yieldUnit:"buah/pohon/tahun"},
 mangga:{areaM2:64,spacing:"8 × 8 m",yieldQty:250,yieldUnit:"buah/pohon/tahun"},
 alpukat:{areaM2:64,spacing:"8 × 8 m",yieldQty:250,yieldUnit:"buah/pohon/tahun"},
 kelapa_sawit:{areaM2:64,spacing:"8 × 8 m",yieldQty:1800,yieldUnit:"buah/tandan ekuivalen/pohon/tahun"},
 kopi:{areaM2:9,spacing:"3 × 3 m",yieldQty:900,yieldUnit:"buah ekuivalen/pohon/tahun"},
 kakao:{areaM2:9,spacing:"3 × 3 m",yieldQty:1200,yieldUnit:"buah ekuivalen/pohon/tahun"},
 pisang:{areaM2:16,spacing:"4 × 4 m",yieldQty:250,yieldUnit:"buah/pohon/tahun"},
 pepaya:{areaM2:9,spacing:"3 × 3 m",yieldQty:1800,yieldUnit:"buah/pohon/tahun"},
 padi:{areaM2:4,spacing:"20 × 20 cm; modul 4 m²",yieldQty:1.854,yieldUnit:"kg gabah/modul 4 m²",note:"BPS SEP 2024 Table 2.1: UTP padi panen sendiri 46.35 ku/ha, dinormalisasi menjadi 1.854 kg/4 m²; mutu GKP/GKG belum ditetapkan."},
 tomat:{areaM2:4,spacing:"50–60 × 50–60 cm; modul 4 m²",yieldQty:8,yieldUnit:"kg/modul 4 m²"},
 kentang:{areaM2:4,spacing:"70–80 × 30 cm; modul 4 m²",yieldQty:8,yieldUnit:"kg umbi/modul 4 m²"},
 kedelai:{areaM2:4,spacing:"40 × 15 cm; modul 4 m²",yieldQty:0.8,yieldUnit:"kg biji/modul 4 m²"},
 kacang_tanah:{areaM2:4,spacing:"40 × 15 cm; modul 4 m²",yieldQty:1,yieldUnit:"kg polong/modul 4 m²"},
 kacang_hijau:{areaM2:4,spacing:"40 × 15 cm; modul 4 m²",yieldQty:0.6,yieldUnit:"kg biji/modul 4 m²"},
 kacang_panjang:{areaM2:4,spacing:"50–60 × 30 cm; modul 4 m²",yieldQty:4,yieldUnit:"kg/modul 4 m²"},
 mentimun:{areaM2:4,spacing:"70–100 × 40–60 cm; modul 4 m²",yieldQty:8,yieldUnit:"kg/modul 4 m²"},
 terong:{areaM2:4,spacing:"60–70 × 60–70 cm; modul 4 m²",yieldQty:8,yieldUnit:"kg/modul 4 m²"},
 bayam:{areaM2:4,spacing:"20 × 20 cm; modul 4 m²",yieldQty:2,yieldUnit:"kg/modul 4 m²"},
 kangkung:{areaM2:4,spacing:"15 × 15 cm; modul 4 m²",yieldQty:3,yieldUnit:"kg/modul 4 m²"},
 sawi:{areaM2:4,spacing:"25 × 25 cm; modul 4 m²",yieldQty:3,yieldUnit:"kg/modul 4 m²"},
 kubis:{areaM2:4,spacing:"50–60 × 50–60 cm; modul 4 m²",yieldQty:10,yieldUnit:"kg/modul 4 m²"},
 wortel:{areaM2:4,spacing:"20 × 10 cm; modul 4 m²",yieldQty:5,yieldUnit:"kg/modul 4 m²"},
 jahe:{areaM2:4,spacing:"30 × 30 cm; modul 4 m²",yieldQty:4,yieldUnit:"kg rimpang/modul 4 m²"},
 kunyit:{areaM2:4,spacing:"40 × 30 cm; modul 4 m²",yieldQty:6,yieldUnit:"kg rimpang/modul 4 m²"},
 lengkuas:{areaM2:4,spacing:"50 × 50 cm; modul 4 m²",yieldQty:6,yieldUnit:"kg rimpang/modul 4 m²"},
 serai:{areaM2:4,spacing:"50 × 50 cm; modul 4 m²",yieldQty:8,yieldUnit:"kg/modul 4 m²"},
 tebu:{areaM2:4,spacing:"baris 100–130 cm; modul 4 m²",yieldQty:24,yieldUnit:"kg batang/modul 4 m²"},
 nanas:{areaM2:4,spacing:"100 × 50 cm; modul 4 m²",yieldQty:8,yieldUnit:"buah/modul 4 m²"},
 semangka:{areaM2:4,spacing:"200 × 60 cm; modul 4 m²",yieldQty:4,yieldUnit:"buah/modul 4 m²"},
 melon:{areaM2:4,spacing:"100–150 × 50 cm; modul 4 m²",yieldQty:4,yieldUnit:"buah/modul 4 m²"},
 stroberi:{areaM2:4,spacing:"30 × 30 cm; modul 4 m²",yieldQty:2,yieldUnit:"kg/modul 4 m²"},
 kapas:{areaM2:4,spacing:"75 × 25 cm; modul 4 m²",yieldQty:1,yieldUnit:"kg serat/modul 4 m²"},
 tembakau:{areaM2:4,spacing:"90 × 60 cm; modul 4 m²",yieldQty:1.2,yieldUnit:"kg daun kering/modul 4 m²"},
 vanili:{areaM2:16,spacing:"4 × 4 m dengan tanaman panjat",yieldQty:0.5,yieldUnit:"kg polong kering/pohon/tahun"},
 lada:{areaM2:16,spacing:"4 × 4 m dengan tiang panjat",yieldQty:1,yieldUnit:"kg lada kering/pohon/tahun"}
};
for(const c of COMMODITIES){
 const a=AGRONOMY_PROFILES[c.id];
 if(a){Object.assign(c,a);c.agronomyProfileKind="commodity_specific_model_profile";}
 else if(c.unitType==="pohon"){c.areaM2=36;c.plantsPerUnit=1;c.spacing="6 × 6 m (asumsi awal; sesuaikan spesies)";c.yieldUnit="hasil/pohon/siklus";c.agronomyProfileKind="generic_fallback_assumption";}
 else if(c.unitType==="ternak"){c.areaM2=10;c.spacing="alokasi kandang 10 m²/ekor (asumsi awal)";c.yieldUnit="ekor/kelompok";c.agronomyProfileKind="generic_fallback_assumption";}
 else if(c.unitType==="kolam"){c.areaM2=20;c.spacing="20 m²/kolam";c.yieldUnit="ekor/kolam";c.agronomyProfileKind="generic_fallback_assumption";}
 else if(c.unitType==="koloni"){c.areaM2=5;c.spacing="5 m²/koloni";c.yieldUnit="kg/koloni";c.agronomyProfileKind="generic_fallback_assumption";}
 else if(c.unitType==="rak"){c.areaM2=2;c.spacing="2 m²/rak";c.yieldUnit="kg/rak";c.agronomyProfileKind="generic_fallback_assumption";}
 else {c.areaM2=4;c.plantsPerUnit=10;c.spacing="modul lahan 4 m² (estimasi awal)";c.yieldUnit="unit hasil/modul";c.agronomyProfileKind="generic_fallback_assumption";}
 c.agronomyEvidenceStatus="requires_commodity_specific_source_review";
}
if(COMMODITIES.length!==60)throw new Error("Katalog harus berisi tepat 60 komoditas; saat ini "+COMMODITIES.length);
const COMMODITY_BY_ID=Object.fromEntries(COMMODITIES.map(c=>[c.id,c]));

// Physical market-unit references are kept separate from legacy game quantity indexes.
// A reference unit does NOT mean existing NPC/player quantities have been converted.
const MARKET_UNIT_REGISTRY=Object.freeze({
 kelapa:{unit:"buah",productForm:"kelapa utuh",status:"owner_locked_reference_unit",source:"owner-locked direct retail benchmark; docs/COMMODITY_CHAIN_TIER_STANDARD.md",period:"owner benchmark",evidenceLinks:["docs/COMMODITY_CHAIN_TIER_STANDARD.md"]},
 padi:{unit:"kg",productForm:"gabah; GKP/GKG basis unresolved",status:"reference_unit_form_basis_gate",source:"Bapanas monthly producer-price metadata; docs/COMMODITY_60_BULK_DATA_REGISTER.md",period:"2025-06; GKP is not GKG or milled rice",evidenceLinks:["https://data.badanpangan.go.id/"]},
 jagung:{unit:"kg",productForm:"jagung pipilan kering",status:"official_reference_unit_quality_gate",source:"Bapanas monthly producer-price metadata; docs/COMMODITY_60_BULK_DATA_REGISTER.md",period:"2025-06 and 2025-11; moisture/quality basis remains explicit",evidenceLinks:["https://data.badanpangan.go.id/","https://www.bps.go.id/id/publication/2026/04/24/ab557ad3c44be1254c87c5aa/statistik-harga-produsen-pertanian-subsektor-tanaman-pangan-hortikultura-dan-tanaman-perkebunan-rakyat-2025.html"]},
 sapi_potong:{unit:"kg",productForm:"bobot hidup",status:"official_reference_unit_stage_locked",source:"Bapanas monthly producer-price metadata; docs/COMMODITY_60_BULK_DATA_REGISTER.md",period:"2025-06 live cattle producer price",evidenceLinks:["https://data.badanpangan.go.id/","https://www.bps.go.id/id/publication/2026/04/24/471c9fc5982e7c8927c362f8/statistik-harga-produsen-pertanian-subsektor-peternakan-dan-perikanan-2025.html"]},
 ayam_pedaging:{unit:"ekor",productForm:"ayam ras hidup",status:"official_reference_unit_stage_locked",source:"Bapanas monthly producer-price metadata; docs/COMMODITY_60_BULK_DATA_REGISTER.md",period:"2025-06, 2025-11 and 2026-01; explicitly Rp/ekor hidup",evidenceLinks:["https://data.badanpangan.go.id/","https://www.bps.go.id/id/publication/2026/04/24/471c9fc5982e7c8927c362f8/statistik-harga-produsen-pertanian-subsektor-peternakan-dan-perikanan-2025.html"]},
 kelapa_sawit:{unit:"kg",productForm:"tandan buah segar (TBS)",status:"cost_yield_reference_unit_scale_gate",source:"BPS SEP 2024 Table 2.8; docs/COMMODITY_60_BULK_AUDIT.md",period:"2024; production and cost/yield reference, not a current price quote",evidenceLinks:["https://www.bps.go.id/id/publication/2025/01/24/8faa8436999bb9b54ba0b7a9/hasil-survei-ekonomi-pertanian--sep--2024--nilai-dan-biaya-produksi-beberapa-komoditas-utama-pada-subsektor-tanaman-pangan--hortikultura--dan-perkebunan.html"]},
 karet:{unit:"kg",productForm:"lateks",status:"cost_yield_reference_unit_scale_gate",source:"BPS SEP 2024 Table 2.9; docs/COMMODITY_60_BULK_AUDIT.md",period:"2024; production and cost/yield reference, not a current price quote",evidenceLinks:["https://www.bps.go.id/id/publication/2025/01/24/8faa8436999bb9b54ba0b7a9/hasil-survei-ekonomi-pertanian--sep--2024--nilai-dan-biaya-produksi-beberapa-komoditas-utama-pada-subsektor-tanaman-pangan--hortikultura--dan-perkebunan.html"]},
 kedelai:{unit:"kg",productForm:"biji kedelai kering",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.1; national annual producer-price series",period:"2021-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 kacang_hijau:{unit:"kg",productForm:"biji kering",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.1; national annual producer-price series",period:"2021-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 kacang_tanah:{unit:"kg",productForm:"kacang tanah",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.1; national annual producer-price series",period:"2021-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 bawang_merah:{unit:"kg",productForm:"bawang merah",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.1; national annual producer-price series",period:"2021-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 bawang_putih:{unit:"kg",productForm:"bawang putih",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.1; national annual producer-price series",period:"2021-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 cabai_merah:{unit:"kg",productForm:"cabai merah",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.1; national annual producer-price series",period:"2021-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 cabai_rawit:{unit:"kg",productForm:"cabai rawit",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.1; national annual producer-price series",period:"2021-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 ubi_kayu:{unit:"kg",productForm:"singkong/ubi kayu segar",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025; national annual producer-price series",period:"2021-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 ubi_jalar:{unit:"kg",productForm:"ketela rambat segar",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025; national annual producer-price series",period:"2020-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 tomat:{unit:"kg",productForm:"tomat",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.20; national annual producer-price series",period:"2020-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 wortel:{unit:"kg",productForm:"wortel",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.21; national annual producer-price series",period:"2020-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 mangga:{unit:"kg",productForm:"mangga",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.23; national annual producer-price series",period:"2020-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 jeruk:{unit:"kg",productForm:"jeruk keprok/siam",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.1; national annual producer-price series",period:"2021-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 kopi:{unit:"kg",productForm:"kopi robusta",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.1; national annual producer-price series",period:"2021-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 lada:{unit:"kg",productForm:"lada/merica",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.1; national annual producer-price series",period:"2021-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 pisang:{unit:"sisir",productForm:"pisang",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.1; national annual producer-price series",period:"2021-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 kambing:{unit:"kg",productForm:"berat hidup",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.1; national annual producer-price series",period:"2021-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 ayam_petelur:{unit:"kg",productForm:"telur ayam ras",status:"official_producer_price_unit",source:"BPS Statistik Harga Produsen Pertanian Subsektor Peternakan dan Perikanan; telur ayam ras",period:"2025",evidenceLinks:["https://www.bps.go.id/id/publication/2026/04/24/471c9fc5982e7c8927c362f8/statistik-harga-produsen-pertanian-subsektor-peternakan-dan-perikanan-2025.html"]},
 bebek:{unit:"ekor",productForm:"itik/bebek hidup",status:"official_producer_price_unit_stage_weight_reference",source:"BPS Peternakan dalam Angka; itik/bebek Rp/ekor = 1,5 kg",period:"2023",evidenceLinks:["https://www.bps.go.id"]},
 lele:{unit:"kg",productForm:"ikan lele",status:"official_producer_price_unit_stage_locked",source:"BPS Statistik Harga Produsen Pertanian Subsektor Peternakan dan Perikanan; seri harga produsen perikanan",period:"2024 reference; 2025 publication confirms producer-price coverage",evidenceLinks:["https://www.bps.go.id/id/publication/2026/04/24/471c9fc5982e7c8927c362f8/statistik-harga-produsen-pertanian-subsektor-peternakan-dan-perikanan-2025.html"]},
 nila:{unit:"kg",productForm:"ikan nila",status:"official_producer_price_unit_stage_locked",source:"BPS Statistik Harga Produsen Pertanian Subsektor Peternakan dan Perikanan; seri harga produsen perikanan",period:"2024 reference; 2025 publication confirms producer-price coverage",evidenceLinks:["https://www.bps.go.id/id/publication/2026/04/24/471c9fc5982e7c8927c362f8/statistik-harga-produsen-pertanian-subsektor-peternakan-dan-perikanan-2025.html"]},
 gurami:{unit:"kg",productForm:"ikan gurami",status:"official_producer_price_unit_stage_locked",source:"BPS Statistik Harga Produsen Pertanian Subsektor Peternakan dan Perikanan; seri harga produsen perikanan",period:"2024 reference; 2025 publication confirms producer-price coverage",evidenceLinks:["https://www.bps.go.id/id/publication/2026/04/24/471c9fc5982e7c8927c362f8/statistik-harga-produsen-pertanian-subsektor-peternakan-dan-perikanan-2025.html"]},
 patin:{unit:"kg",productForm:"ikan patin",status:"official_producer_price_unit_stage_locked",source:"BPS Statistik Harga Produsen Pertanian Subsektor Peternakan dan Perikanan; seri harga produsen perikanan",period:"2024 reference; 2025 publication confirms producer-price coverage",evidenceLinks:["https://www.bps.go.id/id/publication/2026/04/24/471c9fc5982e7c8927c362f8/statistik-harga-produsen-pertanian-subsektor-peternakan-dan-perikanan-2025.html"]},
 kacang_panjang:{unit:"kg",productForm:"kacang panjang",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.14; national provincial producer-price series",period:"2020-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 kangkung:{unit:"kg",productForm:"kangkung",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.15; national provincial producer-price series",period:"2020-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 kentang:{unit:"kg",productForm:"kentang",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.16; national provincial producer-price series",period:"2020-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 mentimun:{unit:"kg",productForm:"ketimun/mentimun",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.17; national provincial producer-price series",period:"2020-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 kubis:{unit:"kg",productForm:"kol/kubis",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.18; national provincial producer-price series",period:"2020-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 terong:{unit:"kg",productForm:"terong",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.19; national provincial producer-price series",period:"2020-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 pepaya:{unit:"kg",productForm:"pepaya",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.24; national provincial producer-price series",period:"2020-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 semangka:{unit:"kg",productForm:"semangka",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.28; national provincial producer-price series",period:"2020-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 kakao:{unit:"kg",productForm:"kakao",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.33; national provincial producer-price series",period:"2020-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 bayam:{unit:"kg",productForm:"bayam segar",status:"official_annual_producer_price_unit",source:"Kementan Pusdatin Statistik Harga Komoditas Pertanian 2025 Table 2.10; producer price explicitly Rp/Kg",period:"2020-2024",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/c9c87ec57f8a22249659ace0dc306047.pdf"]},
 udang_vaname:{unit:"kg",productForm:"udang vaname hasil budidaya",status:"official_aquaculture_production_value_unit",source:"BPS Sumenep citing KKP 2024 aquaculture production volume/value; supports Rp/kg production-value basis, not national producer-price series",period:"2024",evidenceLinks:["https://sumenepkab.bps.go.id/"]},
 jamur_tiram:{unit:"kg",productForm:"jamur tiram segar hasil panen",status:"government_extension_farmer_sale_reference",source:"Ditjen Hortikultura Kementan; farmer case reports harvest in kg and direct sale price per kg; local enterprise evidence, not national producer-price series",period:"2023-10-27",evidenceLinks:["https://hortikultura.pertanian.go.id/meraup-rupiah-dari-usaha-tani-jamur-tiram/"]},
 sawi:{unit:"kg",productForm:"petsai/sawi segar",status:"official_provincial_producer_price_unit",source:"BPS Kabupaten Jeneponto Statistik Tanaman Hortikultura 2021 Lampiran 4; producer prices explicitly Rp/Kg",period:"2018-2021; provincial district reference, not national series",evidenceLinks:["https://web-api.bps.go.id/download.php?f=Nb%2FFKKybTQa7SaWiLdjH9ndtYWFrQ3czbVBSbDdROTg0bVFVYUF3bkJXZy94bTB5dS9vZnFWS2U5b21GaC9vRTFSZC9sVW9Fajl1eXFZQS9UeDNzY3kxR3lkZTNnVVFlaEZzWTZ4aFdpSlFEZDQvOWZaa05PWWQralVBSVJiSFdGQ3lDeTRqcnpydnNZcUs2SVQ3TkNHWDR4Rks4dlhMam13SjJ6bjcyR2tGMFRqdW5pRGR0b1RvNWpOS1R2SDVXczluOU94RUx5ZkxMbExXUEU3QjBEWFNGbTNDR1dKSEo1L3pZNXNhU2p3VmY2T0VGS0tSYzAzd0pHc1lDeUM3cEoxejIvZGZObmM4M1U4VjYwcEwwdk5kR3I5YlFMcjQwSkozRkR3PT0%3D"]},
 nanas:{unit:"10 kg",productForm:"buah nanas segar; producer transaction unit is 10 kg",status:"official_provincial_producer_price_unit",source:"BPS Sumatera Selatan Statistik Harga Produsen Sektor Pertanian 2021 Table 2.2.4; title explicitly Rp/10 kg",period:"2009-2021; provincial reference, not national series",evidenceLinks:["https://web-api.bps.go.id/download.php?f=+2oVyr3e9pVdwBbSpnOTXGVKQmRYM01nNHA1YmdQNUwyZllqaVR6VnJCR0RXNlRVRlpKTW9xOVJGWWhia2twLzBLc1pJYXB0Wlpwc21uMktPT0M5c0x6MThUQWhwODZmMkxtL0prZnZ6cWM1bnNYUkVsa1k5bG4vUjdhRStWZzJMdDBuSG1COWVTM28wYSt0dzJ4bTBycUxoTnptY3JsRUtiSWFQUmlYR0dYYWpVZERzWVcrZ3dEL1dJRTU5WE1FYXd1L0VOUXdRbE9mVkxRL3VoU0dJRHVxeWlha2tBL3c2MTBhSWxENmxHdWlYcXAvR2hpTnBqVWpVUlJiZDhTR0MwWFFlM09tRXNsNTF4WjRQMkVpS3FUYUxFUHZvU3p1bnRBOThkRUFWSE5GT3JPdVVIdlN5NzRScHMybUYvdTU3V0Nxa3lzVGFWRkJNNzRO"]},
 durian:{unit:"10 kg",productForm:"buah durian segar; producer transaction unit is 10 kg",status:"official_provincial_producer_price_unit",source:"BPS Sumatera Selatan Statistik Harga Produsen Sektor Pertanian 2021 Table 2.2.5; title explicitly Rp/10 kg",period:"2009-2021; provincial reference, not national series",evidenceLinks:["https://web-api.bps.go.id/download.php?f=+2oVyr3e9pVdwBbSpnOTXGVKQmRYM01nNHA1YmdQNUwyZllqaVR6VnJCR0RXNlRVRlpKTW9xOVJGWWhia2twLzBLc1pJYXB0Wlpwc21uMktPT0M5c0x6MThUQWhwODZmMkxtL0prZnZ6cWM1bnNYUkVsa1k5bG4vUjdhRStWZzJMdDBuSG1COWVTM28wYSt0dzJ4bTBycUxoTnptY3JsRUtiSWFQUmlYR0dYYWpVZERzWVcrZ3dEL1dJRTU5WE1FYXd1L0VOUXdRbE9mVkxRL3VoU0dJRHVxeWlha2tBL3c2MTBhSWxENmxHdWlYcXAvR2hpTnBqVWpVUlJiZDhTR0MwWFFlM09tRXNsNTF4WjRQMkVpS3FUYUxFUHZvU3p1bnRBOThkRUFWSE5GT3JPdVVIdlN5NzRScHMybUYvdTU3V0Nxa3lzVGFWRkJNNzRO"]},
 madu:{unit:"kg",productForm:"madu hutan; does not establish apiary-harvest price behavior",status:"official_forest_honey_producer_unit_scope_limited",source:"BPS Statistik Harga Produsen Perdesaan Kabupaten Melawi 2023 Table 4.2; commodity explicitly Madu Hutan, unit KG; forestry subsector farm-gate survey",period:"2021-2023; Sayan and Ella Hilir subdistricts",evidenceLinks:["https://web-api.bps.go.id/download.php?f=7tlwHt%2F6ImJPo8ETIdREK0kyNzJGdlhYK05ndklvakJkcGJ3SmtxcXZBem95Q1NzQW9SOFhGb3FBMVoxby9UQTd6T3FpeVkvRTV1Zm1tOFIwdWw5S2RWYk94SVRrY1l1RHF0TGcrSkFGOHRBeG1ERnZTRTRBMnQreEp5eDNXMzJvM3lvckE1Vm5nblc2K3QyRHFwZ1UzSFVvMXhxd01nWG1SOCs0VUEwVDZOTE8yS2h1dUQxWHdYbzhhOGFPSW9aUTYrUmtTQUdEL0pETXJwMW80djlWaThwdDJObERGays4TVdPc3hoRkpORU1tdVJNY3FHdFYybFdnNklFQlJXMTM5eElUaUF2YW5hRWY4RGxXMjNwNHdLb2R2TTh0TVlRNXJEMjF3PT0%3D"]},
 sapi_perah:{unit:"ekor",productForm:"sapi perah hidup; reference weight 250 kg per head",status:"official_provincial_producer_price_unit_stage_weight_reference",source:"BPS Statistik Harga Produsen Perdesaan Provinsi Jawa Tengah 2023 Appendix 15; table header explicitly Rp/Ekor (250 Kg)",period:"2023; 29 regencies in Jawa Tengah",evidenceLinks:["https://web-api.bps.go.id/download.php?f=qRkDkqkpMIs03pHbWetS4XJuN3ZjYnByN0FkL3ZnZCtFd2FLRENOUzNnWDc3eEp6d1hBbWZkbWxIN1dadXJleEtCQTd0RC9sYXhwUkFaNndmR21JTW5LSEttYkdMeUhOLzc4QVJvWmU3LzUzWTJML2F3VlV4YWRkUkFSSk4xYlorWGR3WFpqdU5xOEt3V2xqblhDWkNHYWE1MVY1ano2NnJ3N3ZuT3lZNnplZ3orVklaSmpNZHd6Vjd3VW15SmpEZGsyOGROU1ZwcldVY2krbCthOElvTzhkY1ZVZ0ZLcWhWWWRmQWYxL2pvOXNDZzhNWVBkRkxjYTdFbmFWM2xtclUrWVJGR0RPR2lDaE1rNFFLbkFaR2p6ckVFaFZtUkkyNjFEM1VnPT0%3D"]},
 domba:{unit:"ekor",productForm:"domba hidup; reference weight 30 kg per head",status:"official_provincial_producer_price_unit_stage_weight_reference",source:"BPS Statistik Harga Produsen Perdesaan Provinsi Jawa Tengah 2023 Appendix 16; table header explicitly 1 Ekor (30 Kg)",period:"2023; 29 regencies in Jawa Tengah",evidenceLinks:["https://web-api.bps.go.id/download.php?f=qRkDkqkpMIs03pHbWetS4XJuN3ZjYnByN0FkL3ZnZCtFd2FLRENOUzNnWDc3eEp6d1hBbWZkbWxIN1dadXJleEtCQTd0RC9sYXhwUkFaNndmR21JTW5LSEttYkdMeUhOLzc4QVJvWmU3LzUzWTJML2F3VlV4YWRkUkFSSk4xYlorWGR3WFpqdU5xOEt3V2xqblhDWkNHYWE1MVY1ano2NnJ3N3ZuT3lZNnplZ3orVklaSmpNZHd6Vjd3VW15SmpEZGsyOGROU1ZwcldVY2krbCthOElvTzhkY1ZVZ0ZLcWhWWWRmQWYxL2pvOXNDZzhNWVBkRkxjYTdFbmFWM2xtclUrWVJGR0RPR2lDaE1rNFFLbkFaR2p6ckVFaFZtUkkyNjFEM1VnPT0%3D"]},
 melon:{unit:"100 kg",productForm:"buah melon segar; producer transaction unit is 100 kg",status:"official_provincial_producer_price_unit",source:"BPS Statistik Harga Produsen Perdesaan Provinsi Jawa Tengah 2023 Figure 8; producer price explicitly Rp/100 Kg",period:"2023; 29 regencies in Jawa Tengah",evidenceLinks:["https://web-api.bps.go.id/download.php?f=qRkDkqkpMIs03pHbWetS4XJuN3ZjYnByN0FkL3ZnZCtFd2FLRENOUzNnWDc3eEp6d1hBbWZkbWxIN1dadXJleEtCQTd0RC9sYXhwUkFaNndmR21JTW5LSEttYkdMeUhOLzc4QVJvWmU3LzUzWTJML2F3VlV4YWRkUkFSSk4xYlorWGR3WFpqdU5xOEt3V2xqblhDWkNHYWE1MVY1ano2NnJ3N3ZuT3lZNnplZ3orVklaSmpNZHd6Vjd3VW15SmpEZGsyOGROU1ZwcldVY2krbCthOElvTzhkY1ZVZ0ZLcWhWWWRmQWYxL2pvOXNDZzhNWVBkRkxjYTdFbmFWM2xtclUrWVJGR0RPR2lDaE1rNFFLbkFaR2p6ckVFaFZtUkkyNjFEM1VnPT0%3D"]},
 jahe:{unit:"50 kg",productForm:"rimpang jahe segar; producer transaction unit is 50 kg",status:"official_provincial_producer_price_unit",source:"BPS Statistik Harga Produsen Perdesaan Provinsi Jawa Tengah 2023 Appendix 11; table header explicitly (50 Kg)",period:"2023; 29 regencies in Jawa Tengah",evidenceLinks:["https://web-api.bps.go.id/download.php?f=qRkDkqkpMIs03pHbWetS4XJuN3ZjYnByN0FkL3ZnZCtFd2FLRENOUzNnWDc3eEp6d1hBbWZkbWxIN1dadXJleEtCQTd0RC9sYXhwUkFaNndmR21JTW5LSEttYkdMeUhOLzc4QVJvWmU3LzUzWTJML2F3VlV4YWRkUkFSSk4xYlorWGR3WFpqdU5xOEt3V2xqblhDWkNHYWE1MVY1ano2NnJ3N3ZuT3lZNnplZ3orVklaSmpNZHd6Vjd3VW15SmpEZGsyOGROU1ZwcldVY2krbCthOElvTzhkY1ZVZ0ZLcWhWWWRmQWYxL2pvOXNDZzhNWVBkRkxjYTdFbmFWM2xtclUrWVJGR0RPR2lDaE1rNFFLbkFaR2p6ckVFaFZtUkkyNjFEM1VnPT0%3D"]},
 kunyit:{unit:"50 kg",productForm:"rimpang kunyit segar; producer transaction unit is 50 kg",status:"official_provincial_producer_price_unit",source:"BPS Statistik Harga Produsen Perdesaan Provinsi Jawa Tengah 2023 Appendix 11; table header explicitly (50 Kg)",period:"2023; 29 regencies in Jawa Tengah",evidenceLinks:["https://web-api.bps.go.id/download.php?f=qRkDkqkpMIs03pHbWetS4XJuN3ZjYnByN0FkL3ZnZCtFd2FLRENOUzNnWDc3eEp6d1hBbWZkbWxIN1dadXJleEtCQTd0RC9sYXhwUkFaNndmR21JTW5LSEttYkdMeUhOLzc4QVJvWmU3LzUzWTJML2F3VlV4YWRkUkFSSk4xYlorWGR3WFpqdU5xOEt3V2xqblhDWkNHYWE1MVY1ano2NnJ3N3ZuT3lZNnplZ3orVklaSmpNZHd6Vjd3VW15SmpEZGsyOGROU1ZwcldVY2krbCthOElvTzhkY1ZVZ0ZLcWhWWWRmQWYxL2pvOXNDZzhNWVBkRkxjYTdFbmFWM2xtclUrWVJGR0RPR2lDaE1rNFFLbkFaR2p6ckVFaFZtUkkyNjFEM1VnPT0%3D"]},
 lengkuas:{unit:"50 kg",productForm:"rimpang lengkuas segar; producer transaction unit is 50 kg",status:"official_provincial_producer_price_unit",source:"BPS Statistik Harga Produsen Perdesaan Provinsi Jawa Tengah 2023 Appendix 11; table header explicitly (50 Kg)",period:"2023; 29 regencies in Jawa Tengah",evidenceLinks:["https://web-api.bps.go.id/download.php?f=qRkDkqkpMIs03pHbWetS4XJuN3ZjYnByN0FkL3ZnZCtFd2FLRENOUzNnWDc3eEp6d1hBbWZkbWxIN1dadXJleEtCQTd0RC9sYXhwUkFaNndmR21JTW5LSEttYkdMeUhOLzc4QVJvWmU3LzUzWTJML2F3VlV4YWRkUkFSSk4xYlorWGR3WFpqdU5xOEt3V2xqblhDWkNHYWE1MVY1ano2NnJ3N3ZuT3lZNnplZ3orVklaSmpNZHd6Vjd3VW15SmpEZGsyOGROU1ZwcldVY2krbCthOElvTzhkY1ZVZ0ZLcWhWWWRmQWYxL2pvOXNDZzhNWVBkRkxjYTdFbmFWM2xtclUrWVJGR0RPR2lDaE1rNFFLbkFaR2p6ckVFaFZtUkkyNjFEM1VnPT0%3D"]},
 serai:{unit:"ikat",productForm:"serai segar; producer transaction unit is one bundle",status:"official_provincial_producer_price_unit",source:"BPS Statistik Harga Produsen Perdesaan Provinsi Jawa Tengah 2023 Appendix 11 continued; table header explicitly (1 Ikat)",period:"2023; 29 regencies in Jawa Tengah",evidenceLinks:["https://web-api.bps.go.id/download.php?f=qRkDkqkpMIs03pHbWetS4XJuN3ZjYnByN0FkL3ZnZCtFd2FLRENOUzNnWDc3eEp6d1hBbWZkbWxIN1dadXJleEtCQTd0RC9sYXhwUkFaNndmR21JTW5LSEttYkdMeUhOLzc4QVJvWmU3LzUzWTJML2F3VlV4YWRkUkFSSk4xYlorWGR3WFpqdU5xOEt3V2xqblhDWkNHYWE1MVY1ano2NnJ3N3ZuT3lZNnplZ3orVklaSmpNZHd6Vjd3VW15SmpEZGsyOGROU1ZwcldVY2krbCthOElvTzhkY1ZVZ0ZLcWhWWWRmQWYxL2pvOXNDZzhNWVBkRkxjYTdFbmFWM2xtclUrWVJGR0RPR2lDaE1rNFFLbkFaR2p6ckVFaFZtUkkyNjFEM1VnPT0%3D"]},
 tebu:{unit:"kg",productForm:"batang tebu hasil panen",status:"official_producer_price_unit_monthly_reference",source:"Kementan Pusdatin Statistik Terkini Ekonomi Pertanian November 2025 Table 48; producer-price table explicitly labeled Rp/Kg",period:"January-October 2025; October has no quote, January-September reported",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/Terkini_Ekonomi_Pertanian_November_2025_sign.pdf"]},
 teh:{unit:"kg",productForm:"pucuk teh basah pada tahap produsen; teh hijau kering merupakan produk olahan terpisah",status:"official_producer_price_unit_product_form_locked",source:"Kementan Pusdatin Statistik Terkini Ekonomi Pertanian November 2025 Table 48; separate rows for Teh Pucuk Basah and Teh Hijau Kering under Rp/Kg",period:"January-October 2025",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/Terkini_Ekonomi_Pertanian_November_2025_sign.pdf"]},
 tembakau:{unit:"kg",productForm:"daun tembakau kering; rajangan kering dicatat sebagai produk olahan berbeda",status:"official_producer_price_unit_product_form_locked",source:"Kementan Pusdatin Statistik Terkini Ekonomi Pertanian November 2025 Table 48; separate rows for Tembakau Daun Kering and Tembakau Rajang Kering under Rp/Kg",period:"January-October 2025",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/Terkini_Ekonomi_Pertanian_November_2025_sign.pdf"]},
 vanili:{unit:"kg",productForm:"polong vanili kering",status:"official_producer_price_unit_product_form_locked",source:"Kementan Pusdatin Statistik Terkini Ekonomi Pertanian November 2025 Table 48; Vanili Kering producer-price row under Rp/Kg",period:"January-October 2025",evidenceLinks:["https://satudata.pertanian.go.id/assets/docs/publikasi/Terkini_Ekonomi_Pertanian_November_2025_sign.pdf"]},
 alpukat:{unit:"kg",productForm:"buah alpukat segar",status:"official_producer_price_unit_provincial_reference",source:"BPS Statistik Harga Produsen Sektor Pertanian Provinsi Sumatera Selatan 2024 Table 24; producer price explicitly Rp/kg",period:"2010-2024",evidenceLinks:["https://web-api.bps.go.id/download.php?f=W1VPevck%2FRcp3rWCf6MfKUtMV01JeCtkZzRuOTQ0ZHF0WXhXY1Viejk1R1R3bUdSQ09UcWFLcnluY1h5cEV4bWxhbm5EbWRwZkdvWUpoL3NNVllSUm9BaGU3SDdTUThVYmVmNzlmQjRwajdyTjN5emdycWtSZ0YxMit3U2NvM05ZOEgxelZLRC90eEgrSjlrV0Z3d3pEbURDVHFhQkc1blJxZUlaYkh2WTR2b3RnQU1uNWk2RlI3TlBsZzduWEluTWVXTVNTQkJXRCsxNmNRd0orb2lHdEVHcmxlV3VhbFQ1T0NBbEJLMm5pdUNiQVNiZ0FPRW02QjEyS2xvdjNoSFNPL2cyOE1iWC8zWERwYXJRYU82UXRqS1pJaTJnRjhGR3VUckdzL05XZXhHK0YrMXFKSk5PR3hBcnA2V2ZSRlZpNGJyZDk1Vmo4SkEyYk1M"]},
});
for(const c of COMMODITIES){
 const reference=MARKET_UNIT_REGISTRY[c.id]||null;
 c.marketUnitReference=reference?Object.assign({},reference):null;
 c.marketUnitStatus=reference?reference.status:"butuh_riset_lanjutan";
 c.quantityScaleStatus="unconverted_legacy_simulation_index";
}
function parseExactMassUnitKg(unit){
 if(typeof unit!=="string")return null;
 const normalized=unit.trim().toLowerCase();
 if(normalized==="kg")return 1;
 const parts=normalized.split(" ").filter(Boolean);
 if(parts.length!==2||parts[1]!=="kg")return null;
 const mass=Number(parts[0]);
 return Number.isFinite(mass)&&mass>0?mass:null;
}
// Three distinct quantity layers: source statistic, producer transaction, and game inventory.
// No physical conversion is enabled until a commodity-specific factor and test are verified.
// Official agronomic output-unit evidence is separate from producer transaction units.
// A kg/ha productivity statistic does not prove the market transaction unit or price denominator.
const AGRONOMY_PRODUCTION_UNIT_REGISTRY=Object.freeze({
 padi:Object.freeze({
  measurementUnit:"kg/ha",
  productForm:"gabah hasil panen sendiri; mutu GKP/GKG belum dirinci",
  evidenceType:"official_agricultural_economic_survey_productivity",
  source:"BPS, Hasil Survei Ekonomi Pertanian (SEP) 2024, Tabel 2.1, p.15; UTP padi yang dipanen sendiri",
  period:"2024",
  url:"https://www.bps.go.id/id/publication/2025/01/24/8faa8436999bb9b54ba0b7a9/hasil-survei-ekonomi-pertanian-sep-2024-nilai-dan-biaya-produksi-beberapa-komoditas-utama-pada-subsektor-tanaman-pangan-hortikultura-dan-perkebunan.html",
  status:"production_measurement_unit_verified_transaction_quality_basis_unresolved"
 }),

 stroberi:Object.freeze({
  measurementUnit:"kg/ha",
  productForm:"buah stroberi segar",
  evidenceType:"official_horticulture_productivity_statistic",
  source:"Direktorat Jenderal Hortikultura, Buku ATAP Hortikultura 2023, Tabel 3.93 Produktivitas Stroberi 2019–2023",
  period:"2019–2023",
  url:"https://hortikultura.pertanian.go.id/wp-content/uploads/2024/04/buku_atap_2023.pdf",
  status:"production_measurement_unit_verified_transaction_unit_unverified"
 }),
 kapas:Object.freeze({
  measurementUnit:"kg/ha",
  productForm:"serat kapas",
  evidenceType:"official_estate_crop_productivity_statistic",
  source:"Direktorat Jenderal Perkebunan, Statistik Unggulan 2020–2022, komoditas Kapas, tabel Produktivitas",
  period:"2016–2022*",
  url:"https://ditjenbun.pertanian.go.id/template/uploads/2022/08/STATISTIK-UNGGULAN-2020-2022.pdf",
  status:"production_measurement_unit_verified_transaction_unit_unverified"
 })
});
// Candidate units from non-market administrative records are retained for audit only.
// They must never populate MARKET_UNIT_REGISTRY or authorize producer/inventory conversion.
const UNIT_EVIDENCE_REVIEW_REGISTRY=Object.freeze({
 stroberi:Object.freeze({
  candidateUnit:"kg",
  productForm:"buah stroberi segar; ukuran pengadaan tercantum 1 kg",
  evidenceRole:"government_procurement_standard_price_unit",
  source:"Peraturan Gubernur 10 Tahun 2025, Standar Harga Satuan Pemerintah Daerah, entri Buah Stroberi ukuran 1 Kg",
  url:"https://peraturan.bpk.go.id/Download/398896/PERGUB%2010%20TAHUN%202025%20-%20Standar%20Harga%20Satuan%20Pemerintah%20Daerah.pdf",
  transactionEvidenceStatus:"not_verified_administrative_unit_only",
  priceUseStatus:"excluded_from_producer_market_price"
 }),
 kapas:Object.freeze({
  candidateUnit:"kg",
  productForms:Object.freeze(["kapas", "kapas berbiji", "serat kapas"]),
  evidenceRole:"administrative_non_tax_state_revenue_tariff_unit",
  source:"PP Nomor 35 Tahun 2016, lampiran jenis PNBP kelompok tanaman perkebunan; tarif administrasi membedakan kapas, kapas berbiji, dan serat kapas per kilogram",
  url:"https://perizinan.pertanian.go.id/portal-simpel/public/webfile/panduan/Pendaftaran%20Pestisida/Biaya%20Pendaftaran%20Pestisida%20PP%20Nomor%2035%20Tahun%202016.pdf",
  transactionEvidenceStatus:"not_verified_administrative_unit_only",
  priceUseStatus:"excluded_from_producer_market_price"
 })
});
const QUANTITY_CONTRACT_REGISTRY=Object.freeze(Object.fromEntries(COMMODITIES.map(c=>{
 const ref=MARKET_UNIT_REGISTRY[c.id]||null;
 return [c.id,Object.freeze({
  commodityId:c.id,
  sourceUnit:ref?ref.unit:null,
  transactionUnit:ref?ref.unit:null,
  transactionProductForm:ref?ref.productForm:null,
  sourceUnitMassKg:ref?parseExactMassUnitKg(ref.unit):null,
  sourceUnitNormalizationStatus:!ref?"missing_source_unit_reference":parseExactMassUnitKg(ref.unit)!==null?"exact_mass_unit_normalization_only":"blocked_non_mass_unit_requires_item_weight",
  inventoryBaseUnit:"legacy_simulation_index",
  physicalInventoryBaseUnit:null,
  conversionFactor:null,
  conversionStatus:"pending_verified_factor_and_product_form",
  conversionTest:"blocked_no_verified_conversion_fixture",
  sourceRef:ref?Object.freeze({source:ref.source,period:ref.period,evidenceLinks:Object.freeze([...(ref.evidenceLinks||[])])}):null,
  sourceUnitStatus:ref?ref.status:"butuh_riset_lanjutan",
  quantityScaleStatus:"unconverted_legacy_simulation_index"
 })];
})));
function auditAgronomyProfileCoverage(){
 const ids=COMMODITIES.map(c=>c.id);
 const specificIds=COMMODITIES.filter(c=>c.agronomyProfileKind==="commodity_specific_model_profile").map(c=>c.id);
 const fallbackIds=COMMODITIES.filter(c=>c.agronomyProfileKind==="generic_fallback_assumption").map(c=>c.id);
 const invalidIds=COMMODITIES.filter(c=>!Number.isFinite(c.areaM2)||c.areaM2<=0||!Number.isFinite(c.yieldQty)||c.yieldQty<=0||!c.yieldUnit||!c.spacing).map(c=>c.id);
 return {catalogCount:ids.length,classifiedCount:specificIds.length+fallbackIds.length,commoditySpecificModelProfileCount:specificIds.length,commoditySpecificModelProfileIds:specificIds,genericFallbackAssumptionCount:fallbackIds.length,genericFallbackAssumptionIds:fallbackIds,records:COMMODITIES.map(c=>({commodityId:c.id,profileKind:c.agronomyProfileKind,evidenceStatus:c.agronomyEvidenceStatus})),invalidAgronomyParameterCount:invalidIds.length,invalidAgronomyParameterIds:invalidIds,evidenceStatus:"requires_commodity_specific_source_review",productionValuesArePhysicalInventoryConversions:false};
}
function getQuantityContract(commodityId){return QUANTITY_CONTRACT_REGISTRY[String(commodityId)]||null;}
function canConvertQuantity(commodityId){const c=getQuantityContract(commodityId);return !!(c&&c.conversionStatus==="verified"&&Number.isFinite(c.conversionFactor)&&c.conversionFactor>0&&c.physicalInventoryBaseUnit);}
function auditQuantityContractCoverage(){
 const ids=COMMODITIES.map(c=>c.id);
 const missingSourceUnitReferenceIds=ids.filter(id=>!MARKET_UNIT_REGISTRY[id]);
 const sourceUnitReferenceIds=ids.filter(id=>!!MARKET_UNIT_REGISTRY[id]);
 const exactMassTransactionUnitIds=sourceUnitReferenceIds.filter(id=>QUANTITY_CONTRACT_REGISTRY[id].sourceUnitNormalizationStatus==="exact_mass_unit_normalization_only");
 const nonMassTransactionUnitIds=sourceUnitReferenceIds.filter(id=>QUANTITY_CONTRACT_REGISTRY[id].sourceUnitNormalizationStatus==="blocked_non_mass_unit_requires_item_weight");
 const physicalInventoryConversionEnabledIds=ids.filter(id=>canConvertQuantity(id));
 const agronomyProductionUnitReferenceIds=Object.keys(AGRONOMY_PRODUCTION_UNIT_REGISTRY).filter(id=>ids.includes(id));
 const nonMarketUnitEvidenceReviewIds=Object.keys(UNIT_EVIDENCE_REVIEW_REGISTRY).filter(id=>ids.includes(id));
 return {
  catalogCount:ids.length,
  quantityContractCount:Object.keys(QUANTITY_CONTRACT_REGISTRY).length,
  sourceUnitReferenceCount:sourceUnitReferenceIds.length,
  missingSourceUnitReferenceCount:missingSourceUnitReferenceIds.length,
  missingSourceUnitReferenceIds,
  exactMassTransactionUnitCount:exactMassTransactionUnitIds.length,
  exactMassTransactionUnitIds,
  nonMassTransactionUnitCount:nonMassTransactionUnitIds.length,
  nonMassTransactionUnitIds,
  physicalInventoryConversionEnabledCount:physicalInventoryConversionEnabledIds.length,
  physicalInventoryConversionEnabledIds,
  physicalInventoryConversionBlockedCount:ids.length-physicalInventoryConversionEnabledIds.length,
  agronomyProductionUnitReferenceCount:agronomyProductionUnitReferenceIds.length,
  agronomyProductionUnitReferenceIds,
  nonMarketUnitEvidenceReviewCount:nonMarketUnitEvidenceReviewIds.length,
  nonMarketUnitEvidenceReviewIds,
  legacyQuantityScaleStatus:"unconverted_legacy_simulation_index",
  physicalConversionStatus:"blocked_until_commodity_specific_factor_and_test_are_verified"
 };
}
// Exact producer transaction mass normalization only. This never converts legacy game inventory.
// Non-mass units (buah, ekor, ikat, sisir) require item-specific weight evidence and remain blocked.
function getProducerUnitMassKg(commodityId){
 const id=String(commodityId),ref=MARKET_UNIT_REGISTRY[id],contract=getQuantityContract(id);
 if(!ref||!contract)return {ok:false,reason:"market_unit_reference_missing",commodityId:id};
 if(contract.sourceUnitNormalizationStatus!=="exact_mass_unit_normalization_only")return {ok:false,reason:"non_mass_transaction_unit_requires_item_weight",commodityId:id,unit:ref.unit,productForm:ref.productForm};
 const massKg=Number(contract.sourceUnitMassKg);
 if(!Number.isFinite(massKg)||massKg<=0)return {ok:false,reason:"invalid_mass_unit_reference",commodityId:id,unit:ref.unit};
 return {ok:true,commodityId:id,transactionUnit:ref.unit,massKg,normalizedUnit:"kg",productForm:ref.productForm,source:ref.source,period:ref.period,status:contract.sourceUnitNormalizationStatus};
}
function normalizeProducerQuantityToKg(commodityId,quantity){
 const unit=getProducerUnitMassKg(commodityId);
 if(!unit.ok)return unit;
 const q=Number(quantity);
 if(quantity===null||quantity===undefined||quantity===""||!Number.isFinite(q)||q<0)return {ok:false,reason:"invalid_quantity",commodityId:String(commodityId)};
 return {ok:true,commodityId:String(commodityId),inputQuantity:q,inputUnit:unit.transactionUnit,quantityKg:q*unit.massKg,outputUnit:"kg",conversionFactor:unit.massKg,productForm:unit.productForm,status:unit.status};
}
function normalizeProducerQuoteToKg(commodityId,pricePerTransactionUnit){
 const unit=getProducerUnitMassKg(commodityId);
 if(!unit.ok)return unit;
 const price=Number(pricePerTransactionUnit);
 if(pricePerTransactionUnit===null||pricePerTransactionUnit===undefined||pricePerTransactionUnit===""||!Number.isFinite(price)||price<0)return {ok:false,reason:"invalid_price",commodityId:String(commodityId)};
 return {ok:true,commodityId:String(commodityId),inputPrice:price,inputUnit:unit.transactionUnit,pricePerKg:price/unit.massKg,outputUnit:"Rp/kg",kgPerTransactionUnit:unit.massKg,productForm:unit.productForm,source:unit.source,period:unit.period,status:unit.status};
}
if(typeof window!=="undefined")window.AgroCommodityUnits={version:"0.4.0",registry:MARKET_UNIT_REGISTRY,agronomyProductionUnitRegistry:AGRONOMY_PRODUCTION_UNIT_REGISTRY,unitEvidenceReviewRegistry:UNIT_EVIDENCE_REVIEW_REGISTRY,quantityContracts:QUANTITY_CONTRACT_REGISTRY,getQuantityContract,canConvertQuantity,auditQuantityContractCoverage,auditAgronomyProfileCoverage,getProducerUnitMassKg,normalizeProducerQuantityToKg,normalizeProducerQuoteToKg};

const COMMODITY_ECONOMICS={
 padi:{unit:"kg gabah (UTP panen sendiri; mutu GKP/GKG belum dikunci)",growDays:110,yieldPer4m2:1.854,costPer4m2:6115.036,productionValuePer4m2:10547.944,reportedIncomePer4m2:4432.844,farmerPrice:5760,costPerKg:3590,sourceEvidence:{source:"BPS SEP 2024 Table 2.1, p.15",geography:"Indonesia",holdingType:"UTP",period:"2024",denominator:"per hectare; converted arithmetically to 4 m²",productionValuePerHa:26369860,productionCostPerHa:15287590,reportedIncomePerHa:11082110,producerPricePerKg:5760,productionCostPerKg:3590,yieldKgPerHa:4635,yieldUnit:"kg gabah/ha",sourceUnitStatus:"GKP/GKG quality basis unresolved"},notes:"Nilai biaya dan hasil adalah rata-rata nasional UTP padi yang dipanen sendiri. Harga produsen Rp5.760/kg dan produktivitas 46,35 ku/ha dilaporkan terpisah oleh BPS; jangan memaksa perkalian keduanya agar sama persis dengan nilai produksi tabel. Biaya/subsidi terimputasi belum seluruhnya dihitung. Konversi gabah-ke-beras tersedia sebagai estimator historis berbasis provinsi (SKGB 2018), tetapi belum mengotorisasi konversi inventaris fisik; mutu input, hasil samping penggilingan dan pembaruan SKGB 2025 masih harus ditinjau."},
 kelapa:{unit:"buah",growDays:1080,yieldPerCycle:20,cyclesDays:30,farmerPrice:3500,retailPrice:13000,processed:{name:"Es kelapa",outputUnit:"gelas",inputPerUnit:1,price:13000,otherCost:2500},notes:"Harga tengkulak mengikuti harga game kelapa yang sudah ada; bukan harga nasional yang seragam."},
 cabai_merah:{unit:"kg",growDays:100,yieldPer4m2:2.36,costPer4m2:24310,farmerPrice:27810,tengkulakPrice:25000,retailPrice:35000,processed:{id:"sambal_cabai_250g",name:"Sambal kemasan 250 g",inputKg:.25,price:18000,otherCost:4500,outputQty:1,outputUnit:"kemasan",inputTier:1,outputTier:4,routeId:"cabai-merah-to-sambal-250g"},notes:"Acuan statistik BPS SEP 2024: nilai produksi Rp159,09 juta/ha, biaya Rp60,78 juta/ha, produktivitas 0,59 kg/m², harga petani Rp27.810/kg dan biaya Rp13.340/kg. Game memakai 4 m² per unit petak; angka setup Rp24.310 sedikit di atas acuan biaya 4 m² untuk memasukkan biaya pengelolaan."},
 jagung:{unit:"kg pipilan kering",growDays:100,yieldPer4m2:1.72,costPer4m2:4594,farmerPrice:5992,tengkulakPrice:5400,retailPrice:8000,processed:{id:"jagung_bakar",name:"Jagung bakar",inputKg:.25,price:10000,otherCost:2500,outputQty:1,outputUnit:"porsi",inputTier:1,outputTier:4,routeId:"jagung-kering-to-jagung-bakar"},notes:"BPS SEP 2024 melaporkan produktivitas rata-rata 42,94 kuintal/ha, biaya produksi Rp11,486 juta/ha dan harga petani Rp4.970/kg; dataset Badan Pangan Nasional mencatat Rp5.992/kg pada November 2025. Hasil 1,72 kg/4 m² dan biaya Rp4.594/4 m² diturunkan dari survei 2024; variasi wilayah, varietas dan kadar air tetap berlaku."}
};

if(typeof window!=="undefined"&&window.AgroCommodityUnits)window.AgroCommodityUnits.commodityEconomics=COMMODITY_ECONOMICS;

// Historical official provincial conversion baseline from BPS SKGB 2018.
// This is a scenario estimator only: it does not authorize player/NPC inventory conversion.
const PADDY_PROCESSING_CONVERSION_REGISTRY=Object.freeze({
 aceh:{gkpToGkgPct:87.86,gkgToRicePct:63.95},
 "sumatera-utara":{gkpToGkgPct:85.74,gkgToRicePct:63.68},
 "sumatera-barat":{gkpToGkgPct:86.86,gkgToRicePct:64.28},
 riau:{gkpToGkgPct:88.76,gkgToRicePct:63.71},
 jambi:{gkpToGkgPct:84.76,gkgToRicePct:64.22},
 "sumatera-selatan":{gkpToGkgPct:85.86,gkgToRicePct:63.75},
 bengkulu:{gkpToGkgPct:85.47,gkgToRicePct:63.94},
 lampung:{gkpToGkgPct:82.92,gkgToRicePct:63.82},
 "kepulauan-bangka-belitung":{gkpToGkgPct:74.12,gkgToRicePct:65.80},
 "kepulauan-riau":{gkpToGkgPct:82.73,gkgToRicePct:63.53},
 "dki-jakarta":{gkpToGkgPct:84.12,gkgToRicePct:65.44},
 "jawa-barat":{gkpToGkgPct:81.99,gkgToRicePct:64.11},
 "jawa-tengah":{gkpToGkgPct:82.60,gkgToRicePct:63.84},
 "di-yogyakarta":{gkpToGkgPct:80.87,gkgToRicePct:63.06},
 "jawa-timur":{gkpToGkgPct:83.17,gkgToRicePct:64.10},
 banten:{gkpToGkgPct:83.04,gkgToRicePct:63.23},
 bali:{gkpToGkgPct:84.56,gkgToRicePct:62.61},
 "nusa-tenggara-barat":{gkpToGkgPct:83.00,gkgToRicePct:63.23},
 "nusa-tenggara-timur":{gkpToGkgPct:89.39,gkgToRicePct:65.03},
 "kalimantan-barat":{gkpToGkgPct:85.54,gkgToRicePct:65.68},
 "kalimantan-tengah":{gkpToGkgPct:85.76,gkgToRicePct:65.94},
 "kalimantan-selatan":{gkpToGkgPct:86.28,gkgToRicePct:65.69},
 "kalimantan-timur":{gkpToGkgPct:86.67,gkgToRicePct:64.57},
 "kalimantan-utara":{gkpToGkgPct:81.63,gkgToRicePct:65.81},
 "sulawesi-utara":{gkpToGkgPct:86.04,gkgToRicePct:62.38},
 "sulawesi-tengah":{gkpToGkgPct:85.79,gkgToRicePct:65.53},
 "sulawesi-selatan":{gkpToGkgPct:83.81,gkgToRicePct:63.71},
 "sulawesi-tenggara":{gkpToGkgPct:83.37,gkgToRicePct:63.75},
 gorontalo:{gkpToGkgPct:84.25,gkgToRicePct:61.99},
 "sulawesi-barat":{gkpToGkgPct:83.98,gkgToRicePct:63.76},
 maluku:{gkpToGkgPct:82.19,gkgToRicePct:62.17},
 "maluku-utara":{gkpToGkgPct:80.46,gkgToRicePct:62.13},
 "papua-barat":{gkpToGkgPct:85.68,gkgToRicePct:66.70},
 papua:{gkpToGkgPct:84.21,gkgToRicePct:63.39},
});
const PADDY_POSTHARVEST_ALLOCATION=Object.freeze({
 gkgForProcessingPct:93.18,gkgLossPct:4.92,gkgFeedPct:0.44,gkgIndustrialPct:0.56,gkgSeedPct:0.90,
 riceForFoodPct:96.67,riceLossPct:2.50,riceFeedPct:0.17,riceIndustrialPct:0.66,
 source:"BPS/Bapanas Petunjuk Teknis Proyeksi Neraca Pangan 2025, Tabel 3.1 (NBM 2018-2020); cross-check: BPS Kabupaten Takalar 2022, Gambar 10",
});
function getPaddyProcessingConversion(provinceId){
 const id=String(provinceId||"").trim().toLowerCase();
 const rates=PADDY_PROCESSING_CONVERSION_REGISTRY[id];
 if(!rates)return {ok:false,reason:"province_conversion_rate_unavailable",provinceId:id||null,availableProvinceCount:Object.keys(PADDY_PROCESSING_CONVERSION_REGISTRY).length,sourcePeriod:"2018"};
 return {ok:true,provinceId:id,...rates,sourcePeriod:"2018",source:"BPS Survei Konversi Gabah ke Beras 2018, Lampiran 4 / Tabel 12",status:"historical_official_baseline_pending_2025_2026_survey_results",inventoryConversionAuthorized:false};
}
function calculatePaddyProcessing(inputKgGkp,provinceId){
 const input=Number(inputKgGkp),conversion=getPaddyProcessingConversion(provinceId);
 if(!conversion.ok)return conversion;
 if(inputKgGkp===null||inputKgGkp===undefined||inputKgGkp===""||!Number.isFinite(input)||input<0)return {ok:false,reason:"invalid_gkp_input",provinceId:String(provinceId)};
 const gkg=input*conversion.gkpToGkgPct/100;
 const gkgForProcessing=gkg*PADDY_POSTHARVEST_ALLOCATION.gkgForProcessingPct/100;
 const rice=gkgForProcessing*conversion.gkgToRicePct/100;
 const riceFood=rice*PADDY_POSTHARVEST_ALLOCATION.riceForFoodPct/100;
 const round=n=>Number(n.toFixed(6));
 return {ok:true,provinceId:conversion.provinceId,input:{quantityKg:input,productForm:"GKP"},conversion:{gkpToGkgPct:conversion.gkpToGkgPct,gkgToRicePct:conversion.gkgToRicePct},outputsKg:{gkg:round(gkg),gkgForProcessing:round(gkgForProcessing),riceMilled:round(rice),riceForFood:round(riceFood)},gkgAllocationKg:{forProcessing:round(gkgForProcessing),loss:round(gkg*PADDY_POSTHARVEST_ALLOCATION.gkgLossPct/100),feed:round(gkg*PADDY_POSTHARVEST_ALLOCATION.gkgFeedPct/100),industrial:round(gkg*PADDY_POSTHARVEST_ALLOCATION.gkgIndustrialPct/100),seed:round(gkg*PADDY_POSTHARVEST_ALLOCATION.gkgSeedPct/100)},riceAllocationKg:{forFood:round(riceFood),loss:round(rice*PADDY_POSTHARVEST_ALLOCATION.riceLossPct/100),feed:round(rice*PADDY_POSTHARVEST_ALLOCATION.riceFeedPct/100),industrial:round(rice*PADDY_POSTHARVEST_ALLOCATION.riceIndustrialPct/100)},allocation:PADDY_POSTHARVEST_ALLOCATION,sourcePeriod:"2018",status:conversion.status,inventoryConversionAuthorized:false,byproductMassStatus:"rice_bran_husk_and_broken_rice_not_separately_quantified"};
}
function auditPaddyProcessingCoverage(){
 const ids=Object.keys(PADDY_PROCESSING_CONVERSION_REGISTRY);
 const missing=["papua-barat-daya","papua-selatan","papua-tengah","papua-pegunungan"];
 const allocationTotals={gkg:PADDY_POSTHARVEST_ALLOCATION.gkgForProcessingPct+PADDY_POSTHARVEST_ALLOCATION.gkgLossPct+PADDY_POSTHARVEST_ALLOCATION.gkgFeedPct+PADDY_POSTHARVEST_ALLOCATION.gkgIndustrialPct+PADDY_POSTHARVEST_ALLOCATION.gkgSeedPct,rice:PADDY_POSTHARVEST_ALLOCATION.riceForFoodPct+PADDY_POSTHARVEST_ALLOCATION.riceLossPct+PADDY_POSTHARVEST_ALLOCATION.riceFeedPct+PADDY_POSTHARVEST_ALLOCATION.riceIndustrialPct};
 return {verifiedHistoricalProvinceCount:ids.length,unavailableProvinceIds:missing,sourcePeriod:"2018",gkgAllocationTotalPct:allocationTotals.gkg,riceAllocationTotalPct:allocationTotals.rice,allocationBalancesTo100Pct:Math.abs(allocationTotals.gkg-100)<1e-9&&Math.abs(allocationTotals.rice-100)<1e-9,inventoryConversionAuthorized:false,byproductMassStatus:"rice_bran_husk_and_broken_rice_not_separately_quantified"};
}

if(typeof window!=="undefined"&&window.AgroCommodityUnits){window.AgroCommodityUnits.paddyProcessingConversionRegistry=PADDY_PROCESSING_CONVERSION_REGISTRY;window.AgroCommodityUnits.getPaddyProcessingConversion=getPaddyProcessingConversion;window.AgroCommodityUnits.calculatePaddyProcessing=calculatePaddyProcessing;window.AgroCommodityUnits.auditPaddyProcessingCoverage=auditPaddyProcessingCoverage;}

