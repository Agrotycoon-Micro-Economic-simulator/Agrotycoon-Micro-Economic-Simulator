# Economic Research-to-Game Translation

Controlled bridge between research evidence and game configuration.

Documents: ECONOMIC_DATA_TRANSLATION_PROTOCOL (translation process and price formation); COMMODITY_INVENTORY_CROSSWALK (owner inventory identity to runtime catalogue mapping).

Every translated value must preserve source document/table/page, period, geography, product/market stage, raw value/unit, denominator, formula, resulting game parameter, target runtime field/module, evidence gap and approval status.

Flow: 02-research → validate/normalize → derive proposed game ranges and regional drivers → owner approval for assumptions/missing-value handling → 04-economic-models runtime integration → tests. Keep research, balancing and live market state separate.
