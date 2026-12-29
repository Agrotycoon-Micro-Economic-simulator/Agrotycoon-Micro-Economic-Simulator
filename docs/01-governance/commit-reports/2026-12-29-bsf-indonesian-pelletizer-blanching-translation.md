# Commit report — Indonesian BSF pelletizer and blanching translation (2026-12-29)

## Objective
Continue the BSF downstream processing cost translation with new evidence on feed pelletizing and larval blanching. Extend existing research data, registry and crosswalk only. No new engine, recipe or runtime parameter.

## Evidence and translation

### 1. Ramdani et al. (2026), Jurnal Riset Ilmu Teknik 4(3), 624–633
DOI: 10.59976/jurit.v4i3.473.
- Semi-automatic catfish feed pellet prototype tested a mixture of 35% fresh maggots, 55% rice bran and 10% tapioca.
- Output 99.2 g/min, equivalent to 5.952 kg/h by extrapolation.
- Reported specific energy 0.0664 kWh/kg wet pellets is a calculated estimate, not direct energy-meter measurement.
- Preliminary cost Rp6,721/kg wet pellets includes raw materials and electricity, excludes labor, maintenance and depreciation.
- Crosswalk stores output, estimated SEC, and combined preliminary cost separately. Electricity-only cost remains null. The formulation is a catfish-feed prototype and is not a poultry-feed recipe.

### 2. BSFL wet-mode fractionation, Processes 9(11), 1888 (2021)
DOI: 10.3390/pr9111888.
- Steam blanching: 0.07 kWh per 500 g fresh larvae; normalized to 0.14 kWh/kg fresh larvae.
- Separate boiling-water heating: 0.169 kWh/kg water.
- These are laboratory-scale observations. The boiling-water figure is not added to steam-blanching energy because the system boundaries are distinct.
- Water volume for steam blanching is not reported.

### 3. Entomo AgroIndustrial blanching protocol (2023)
- 8 kg larval replicate, 90°C, 40 seconds, larvae-to-water ratio 1:10 mass-to-volume.
- Directly translated gross immersion input ratio: 10 L/kg larvae.
- This is not net water consumption. Cooling-water volume, reuse/recirculation, evaporation, wastewater and discharge are unreported.

## Repository changes
- Research dataset adds 3 processing studies; total processing studies now 9.
- Recipe registry adds 3 academic source records and associated claims; total source records 140, recipes 0.
- Crosswalk adds dedicated branches for pelletizer prototype, laboratory steam blanching, and gross immersion-water ratio.
- Regression tests updated for processing study count, registry count and new calculations.
- STATUS and December handoff updated.

## Non-promotion gates
- No HPP or recipe is created from the catfish-feed prototype.
- No electricity-only pelletizer cost is calculated from combined raw-material/electricity cost.
- No net blanching water, cooling water, wastewater or water tariff cost is inferred from gross immersion ratio.
- No commercial-scale Indonesian energy or water parameter is promoted.
- Runtime, game price, CAPEX default and recipe promotion remain blocked.

## Verification
- Final test candidate SHA: `53a27d15e3b64e7aa74e1ad3a1e91c6619769703`.
- GitHub Actions workflow lookup for push and combined status returned no runs/checks for this SHA. CI is **unverified**.
- Do not use earlier CI runs as proof for this candidate.
- Dataset content SHA: `da1ea8864b17e3720a72c7857deadde8c7235728`.
- Registry content SHA: `40ae52821b905813b07aa5caacca93baafa7472a`.

## Final crosswalk clarification
- Follow-up crosswalk commit `44e3084e9be39f2d5887b02bc7a1c4c1702314fd` clarifies that the 10 L/kg figure is gross immersion input, not net water use, and records the lab steam-blanching and calculated pelletizer-energy references in the unmeasured-input gate.
- This crosswalk change occurred after test candidate `53a27d15e3b64e7aa74e1ad3a1e91c6619769703`; therefore the final code candidate is `44e3084e9be39f2d5887b02bc7a1c4c1702314fd` and remains untested/unverified by CI. No Actions run or combined checks were returned for the prior test SHA, and no claim of test success is made.
