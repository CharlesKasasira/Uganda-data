# Uganda Data Public Package

This repository contains curated JSON datasets for Uganda's administrative geography, population context, tourism assets, and currency. The files are intended for developers, analysts, researchers, civic technology teams, and data visualization projects that need structured Uganda reference data.

## Preview the website

The Astro site builds its pages from the JSON in `data/`. With Node.js 22.23.4 or newer, run `npm ci` and `npm run dev`, then open the local URL printed by Astro. The main sections are `/districts/`, `/currency/` and `/downloads/`.

Run `npm run build` to generate the static site in `dist/`. The build also publishes each curated dataset at `/data/uganda-*.json`. Run `npm run preview` to inspect that build locally.

## Featured Files

### `data/uganda-districts.json`

District-level reference data for Uganda.

Includes:

- Country and dataset metadata
- District count and administrative status date
- District-level units, including Kampala Capital City
- Region, district type, reference number, area, 2014 population, and 2023 population estimate
- Source references

Useful for:

- District lookup tables
- Regional dashboards
- Population and density analysis
- Map-based district visualizations

### `data/uganda-lower-administrative-units.json`

Summary data for Uganda's lower administrative hierarchy.

Includes:

- National counts for counties, sub-counties, parishes, and villages
- Administrative hierarchy description
- District-level summaries showing lower-unit counts by district
- Source gap notes where complete lower-level source coverage is limited

Useful for:

- Administrative hierarchy analysis
- Drill-down dashboards from district to village level
- Comparing administrative complexity across districts
- Planning forms, filters, and location pickers

### `data/uganda-population-and-geography.json`

National population and geography overview for Uganda.

Includes:

- 2024 national population estimate note
- District-level population totals and density estimate
- Capital city, official languages, and surface area
- Highest point, bordering countries, major water bodies, and climate summary
- Source references and regional breakdown reference file

Useful for:

- Country profile pages
- Executive summaries
- Baseline statistics in dashboards
- Context sections for reports and presentations

### `data/uganda-national-parks-and-tourism-sites.json`

Reference data for Uganda's national parks and selected tourism sites.

Includes:

- National parks with region, district coverage, and key attractions
- Tourism sites with type, region, district or city, and known features
- Source references

Useful for:

- Tourism maps
- Travel and conservation applications
- Regional tourism analysis
- Enriching district or regional profile pages

### [`data/uganda-currency.json`](data/uganda-currency.json)

Reference data for the Uganda shilling (UGX), including coin and banknote denominations and a timeline from the first national series to the 50th independence anniversary coin. The dataset also describes how to check a 2010-series banknote and where to take damaged notes for assessment. Each section links to its sources through `source_ids`.

Under `denomination_designs`, look up a banknote or coin by `denomination_shillings` to find the landmarks, wildlife, crops and other designs on its front and back.

## Presentation Ideas

This data is best presented through:

- An interactive Uganda map with district and regional filters
- Summary cards for administrative counts, population, and geography
- Drill-down tables for district, county, sub-county, parish, and village structure
- Ranking views for population, area, density, and lower administrative unit counts
- Tourism overlays for national parks and major visitor sites

## Data Format

All files are JSON and use descriptive object keys. Most files include:

- `country`
- `dataset`
- Primary data arrays or summary objects
- `sources`

Applications should read the metadata fields rather than assuming every file is a flat array.

## Notes

Some source files are snapshots or curated summaries. Where lower administrative data has known source limitations, the relevant JSON files include notes so downstream users can handle gaps transparently.
