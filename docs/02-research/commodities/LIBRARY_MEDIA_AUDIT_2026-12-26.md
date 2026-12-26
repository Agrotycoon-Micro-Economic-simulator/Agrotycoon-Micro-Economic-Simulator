# Library media audit — Agrotycoon — 2026-12-26

## Scope observed in the current Library

- 10 screenshots under `/Agrotycoon file blueprint/` showing the Agrotycoon prototype.
- 1 additional wide game-map concept image (`file_1798202212188.jpg`).
- 1 `Agrotycoon: Game Update Board.png`.
- 1 screenshot under `/Contoh game asli/` showing the Sim Companies Google Play Store listing.
- 2 GIF stickers.
- 1 MP4 video (7,243,014 bytes), not yet transcribed or semantically reviewed in this pass.
- Three DOCX sources remain in `/Agrotycoon file blueprint/`: `data game.docx`, `harga komoditi.docx`, `data peternakan dan pertanian.docx`; their text has been retrieved in full, but complete semantic/arithmetical review of every page is still distinct from retrieval.

## Classification and findings

### Agrotycoon prototype screenshots

The ten screenshots depict gameplay UI and simulated state: achievement progress, accounting statement, asset/liability/equity view, daily cash and inventory dashboard, smart/manual warung procurement, tengkulak interaction, warung sales, day transition and daily report.

**Evidence class:** `gameplay_reference` / `design_reference`, not `official_observation`, `owner_business_record`, supplier quote or real-world market data. Amounts displayed by the prototype (including revenue, expenses, inventory values, daily customers and sales) must not be ingested as empirical business costs or market prices.

### Accounting and daily-report observations

- Prototype report shows monthly gross income Rp4,887,000, operating expense Rp3,607,514 and net result Rp1,279,486. These are displayed game values, not verified owner business records.
- Prototype balance sheet displays cash Rp6,279,486; coconut inventory 119 units valued Rp416,500; warung supplies Rp58,400; fixed land value Rp250,000,000 for 2,430 m²; biological assets 0; equipment book value Rp80,000. The displayed total assets are Rp256,834,386. The screenshot does not expose liabilities, equity movements, valuation basis or source provenance; it cannot validate double-entry accounting.
- A later daily report displays 49 buyers, 40 es servings and 2 whole coconuts sold, gross receipts Rp226,000, household purchases and expenses, and net profit Rp143,166. This is an in-game snapshot and its expense categories need to be checked against the accounting separation contract; do not treat it as actual owner sales.
- Smart procurement recommendation uses estimated demand 45 glasses and proposes ice, palm sugar and cups. This is a game recommendation, not observed demand or an approved recipe.
- Manual purchasing screen gives package sizes/prices for ice, palm sugar and cups. These are game settings in the screenshot, not verified current supplier prices.

### Map concept image

The image shows a visual world-map concept with an inherited garden marked 2,430 m², a 1,570 m² expansion, locked medium/big plots, market, school, village hall, party and HQ locations. Treat as a design mockup; do not interpret displayed land area or starting cash as a current game runtime contract unless confirmed by the owner decision register and code.

### Game Update Board

The board describes target direction: manual/automatic warung modes, accounting/report views, demand bands by weather/location, visuals/animation, achievement buffs and a stated maximum achievement buff of 5%. This is design evidence only. The board's claims must be reconciled with current owner decisions, existing modules and runtime tests before implementation. It does not prove these features are currently implemented.

### Sim Companies screenshot

The image is a Google Play Store listing for Sim Companies and is a competitor/reference-game artifact. It is not a market-size or revenue dataset. Use only for gameplay/UI feature benchmarking.

### GIF stickers

Two GIFs are decorative sticker assets with no visible economic or system evidence. No business, price, recipe or gameplay mechanic is inferred from them.

### MP4 video

The 7.24 MB MP4 has not been transcribed or inspected frame-by-frame in this pass. It remains `pending_review`; no numerical claim may be extracted until the speaker/context, timestamp, units, business stage, product form, period and evidence quality are recorded.

## Intake decision

- No screenshot or mockup value is promoted into `REAL_ECONOMIC_DATA`, `AgroMarketReferences`, recipes, HPP, game price, yield or runtime parameters.
- The prototype screenshots may be used to audit UI/accounting behavior against existing contracts, but that is an implementation audit, not economic evidence.
- Keep the MP4 open under AT-001/AT-043. Transcribe and cross-check it against journal/BPS/official sources or owner records before accepting numeric claims.
- Full semantic review of the 223-page game blueprint remains open even though its text retrieval is complete.