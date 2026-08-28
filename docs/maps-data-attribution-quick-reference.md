# Apple Maps Attributions — Quick Reference

Companion to the full [licensing analysis](./maps-data-attribution-licensing-analysis.md) and [categorized notices](./maps-data-attributions.md).

**Revision:** Apple Acknowledgements dated **2026-08-13**  
**Rule of thumb:** an attribution is **not** a reuse license. Prefer **source-direct** acquisition of open datasets; never scrape Apple Maps.

## License-class tallies

| Class | General | Transit | Combined |
| --- | ---: | ---: | ---: |
| Open (express license in notice) | 20 | 29 | 49 |
| Proprietary / permission-only | 8 | 14 | 22 |
| U.S. federal source (verify dataset) | 7 | 0 | 7 |
| Mixed open+proprietary compilation | 0 | 0 | 0 |
| Unspecified / check upstream | 194 | 186 | 380 |
| **Total providers** | **229** | **229** | **458** |

## Reuse-implication tallies

| Reuse class | General | Transit | Combined |
| --- | ---: | ---: | ---: |
| Source-direct | 24 | 31 | 55 |
| Separate permission | 130 | 19 | 149 |
| Check upstream | 75 | 179 | 254 |

## High-risk proprietary layers (do not infer reuse from Apple)

| Provider | Role | Why it matters |
| --- | --- | --- |
| TomTom | Traffic incidents | Apple calls it **proprietary** (copyright + database rights) |
| CoreLogic | U.S. property parcels | Commercial nationwide parcel product |
| Maxar Technologies | Map data | Commercial imagery/spatial intelligence; Apple does not identify Open Data program material |
| Yelp / Foursquare / Tripadvisor / Yext / Booking.com / Zomato / etc. | Listings & reviews | Provenance only — no public downstream license |
| ITO World / JTB / JR Timetable publishers | Transit compilations / timetables | All-rights-reserved or reprinting prohibited |

## Open / source-direct candidates (general)

Obtain these **from the original publisher**, not from Apple Maps:

- **OpenStreetMap contributors** — Map data · **Open – ODbL**
- **Australian Government Dept. of Agriculture, Water and the Environment** — Map data · **Open – CC BY 3.0 AU**
- **British Columbia public-sector information, dataset/provider unspecified** — Unspecified information · **Open Government Licence – BC**
- **Government of Canada public-sector information, dataset unspecified** — Unspecified information · **Open Government Licence – Canada**
- **City of Yokohama** — Takeout/delivery restaurant data · **Open – CC BY 4.0**
- **Commonwealth of Australia** — Map data · **Open – CC BY 4.0** for this credited item
- **Dirección General de Tráfico, Spain** — Map data · **Open – CC BY 4.0**
- **Esri Community Maps contributors** — Road-closure/community map data · **Open – CC BY 4.0**
- **European Union EFFIS** — Fire/environmental map data · **Open – CC BY 4.0**, modified by Apple
- **South Australia Country Fire Service** — Warnings/incidents, sourced from Dec. 3, 2021 onward · **CC BY 4.0**
- **Western Australia Dept. of Fire & Emergency Services** — Fire/emergency map data · **CC BY 4.0**
- **Läkemedelsverket** — Map data · **CC BY 4.0**
- **LINZ / Land Information New Zealand** — Map data · **CC BY 3.0 NZ** in Apple’s specific credit
- **Nancy Milholland** — Map data · **CC BY 4.0**
- **UK public-sector information, unspecified** — Unspecified component · **Open Government Licence v3.0**
- **NSW Rural Fire Service** — Fire/emergency map data · **CC BY 4.0**
- **Queensland Fire and Emergency Services** — Fire/emergency map data · **CC BY 4.0**
- **Vejdirektoratet** — Map data · **CC BY 4.0**
- **Victoria Dept. Environment, Land, Water & Planning** — Map data · **CC BY 4.0**

## Open / source-direct candidates (transit)

- **AC Transit** — Alameda County, California · **CC BY 3.0**
- **Adelaide Metro** — Adelaide · **CC BY 4.0**
- **Arvin Transit** — Arvin, California · **CC BY 4.0**
- **City of Brampton** — Brampton, Ontario · **CC BY 4.0**
- **City of Calgary / Calgary Transit** — Calgary · **Open Government License**
- **City of Saint John** — Saint John · **Open Government License**
- **City of Santa Monica** — Santa Monica · **ODC Attribution License**
- **CUTR-at-USF** — Transit data · **Apache License 2.0** stated by Apple
- **Environment Canterbury** — Canterbury · **CC BY 4.0**
- **Gobierno Vasco** — Basque Country · **CC BY 4.0**
- **Halifax** — Halifax, Nova Scotia · **Open Government License**
- **UK public-sector sources inside ITO GB feed** — Great Britain transit · **OGL v2.0** upstream
- **Irish National Transport Authority** — Upstream Irish public-sector transit data · **CC BY 4.0 International**
- **Town of Milton** — Milton, Ontario · **Open Government Licence**
- **Niagara Region** — Ontario · **Open Government Licence**
- **OpenStreetMap contributors** — Certain map data within NVBW-related material · **ODbL**
- **City of Ottawa** — Ottawa · **Open Government License**
- **Pinpoint** — Santa Cruz, California · **CC BY 4.0**
- **Queensland Government** — Queensland · **CC BY 4.0**
- **Renfe** — Catalonia/Spain · **CC BY 4.0**
- **Rider Transit** — Concord/Kannapolis · **CC BY 3.0**
- **Santa Cruz Metropolitan Transit District** — Santa Cruz · **CC BY 4.0**
- **San Joaquin RTD** — Stockton / San Joaquin · **CC BY 3.0 Unported**
- **STTR** — Québec, Canada · **CC BY 4.0**
- **Transport for London** — London · **TfL Open Data**
- **Town of Oakville** — Oakville, Ontario · **Open Government Licence**
- **Ayuntamiento de València** — Valencia · **CC BY 4.0**
- **VBB Verkehrsverbund Berlin-Brandenburg** — Berlin · **CC BY 3.0 DE**, adapted for Apple Maps; no warranty
- **State of Victoria** — Victoria transit · **CC BY 4.0 Australia**

## Engineering checklist (next steps)

1. **Display path:** If using MapKit / MapKit JS / Apple Maps Server API, keep Apple’s Legal/attribution UI intact and follow Attachment 6 (no bulk extract, no secondary DB, no competing-map training).
2. **Build-your-own path:** For each layer you need (roads, POIs, transit, parcels, traffic, imagery), pick a **source-direct** provider from this inventory or another licensed vendor — do not scrape Apple.
3. **Open layers first:** Start with OSM (ODbL), CC BY government feeds, and GTFS feeds marked source-direct above; record attribution strings in your own app.
4. **Proprietary layers:** Budget for TomTom (or equivalent) traffic, CoreLogic/county parcels, and commercial imagery if required.
5. **Verify before shipping:** Resolve Apple notice ambiguities (generic “map data,” standalone OGL clauses, “CC BY 40,” truncated INPE name, questionable hyperlinks) against the live official portals.
6. **Geography:** Confirm supplier stack for your target countries — Amap/China is called out in Apple’s developer agreement but absent from the acknowledgement list.

## Files

| File | Purpose |
| --- | --- |
| [maps-data-attribution-licensing-analysis.md](./maps-data-attribution-licensing-analysis.md) | Full rights analysis |
| [maps-data-attribution-rights-inventory.json](./maps-data-attribution-rights-inventory.json) | Machine-readable inventory + summary |
| [maps-data-attributions.md](./maps-data-attributions.md) | Categorized raw notices |
| [maps-data-attributions.json](./maps-data-attributions.json) | Machine-readable notices |
| [maps-data-attributions-raw.txt](./maps-data-attributions-raw.txt) | Flat source text |

*Not legal advice.*
