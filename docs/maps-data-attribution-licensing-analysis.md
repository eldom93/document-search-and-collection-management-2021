# Apple Maps Data Attribution and Licensing: Provider Inventory, Rights Analysis, and Reuse Implications

> Start here: [`maps-data-attribution-quick-reference.md`](./maps-data-attribution-quick-reference.md) · Companion inventory: [`maps-data-attributions.md`](./maps-data-attributions.md) · [`maps-data-attributions.json`](./maps-data-attributions.json) · [`maps-data-attributions-raw.txt`](./maps-data-attributions-raw.txt)

## Executive summary

The text supplied by the user matches Apple’s current **Apple Maps “Acknowledgements” attribution document**, revised **August 13, 2026**. Apple’s page is unusually revealing: it identifies a large, heterogeneous supply chain covering base-map and geospatial data, business listings, traffic incidents, road alerts, parcel boundaries, satellite/geospatial content, postal information, terrain and elevation, fire and air-quality information, EV charging stations, weather models and observations, reviews, specialized place data, and a very large set of public-transit feeds.

The most important legal conclusion is that **an attribution is not itself a reuse license**. Apple sometimes expressly identifies an upstream open license—such as the Open Database License for OpenStreetMap, Creative Commons Attribution licenses, Canadian or UK Open Government Licences, or the Open Data Commons Attribution License—but in many other cases it gives only a copyright notice or says data is used “under license” or “with permission.” For those sources, the acknowledgement tells us who contributed data to Apple, but does not grant an Apple Maps user an independent right to copy that contributor’s data.

This distinction is reinforced by Apple’s own contracts. Apple Maps’ general Terms prohibit extracting, scraping, reutilizing, bulk-downloading, creating databases from, copying, modifying, or redistributing the service except as authorized. Apple’s Developer Program agreement goes further for MapKit, MapKit JS, and the Apple Maps Server API: developers may not use Apple Map Data for bulk feeds, secondary or derived databases, competing map services, or unauthorized caching, and generally must display Map Data with the corresponding Apple map.

Accordingly, even where an underlying source is genuinely open—OpenStreetMap is the clearest example—the safe route for independent reuse is to **obtain the underlying dataset directly from its original publisher**, comply with that publisher’s license, and not reverse-extract it from Apple Maps. OpenStreetMap itself permits copying, distribution, adaptation and commercial use subject to attribution and ODbL share-alike conditions; those upstream permissions do not negate Apple’s contractual restrictions on extracting Apple’s composite service.

Three commercially important providers illustrate the opposite end of the spectrum. Apple explicitly calls **TomTom traffic-incident data proprietary** and protected by copyright, database rights and other intellectual-property rights. TomTom independently markets real-time Traffic Incidents data, including closures, crashes, construction and congestion, as a commercial API/service. **CoreLogic** is credited by Apple specifically for U.S. property-parcel data; CoreLogic’s current parcel offering describes more than 157 million U.S. parcel boundaries and numerous standardized attributes as a commercial data product. **Maxar Technologies** is credited for “map data”; Maxar’s commercial geospatial portfolio centers on satellite imagery and derived spatial intelligence. Maxar does operate a separate Open Data program for selected disasters, but it applies a specific CC BY-NC license to those releases; nothing in Apple’s attribution indicates that the Maxar material incorporated into Apple Maps is that Open Data material.

The notice also contains material ambiguities. “Map data” is usually not decomposed into roads versus imagery versus administrative boundaries versus terrain; several entries merely say “Data”; three standalone Open Government Licence statements do not identify the exact contributing dataset; some credits preserve old dataset vintages such as 2010, 2012, 2014, 2017 and 2019; and the page contains apparent typographical or hyperlink anomalies such as “CC BY 40,” the truncated name “Instituto Nacional De Pesquisas Espaci,” and at least two apparently mismatched destination links in Apple’s current HTML.

A final scope point is important: Apple’s **Developer Program License Agreement separately says that the Apple Maps Service includes mapping services distributed in China by Amap Software Co., Ltd.**, yet Amap does not appear in the supplied acknowledgement inventory. That is a meaningful example of why the acknowledgement should not be treated as a complete architectural description of every contractual supplier relationship behind Apple Maps.

## Scope, method, and source framework

I treated a “provider” broadly: an organization, government body, data publisher, operator, aggregator, or named contributor that Apple credits as supplying or originating data. Joint credits remain joint where Apple presents them that way; upstream licensors such as Canada Post, Royal Mail, Ordnance Survey, Arriva, Go-Ahead, and the Irish National Transport Authority are also captured when their rights or source data are expressly identified. Apple Inc. itself, Creative Commons, and Open Data Commons are not treated as data providers.

The exhaustive inventory below is grounded primarily in Apple’s live acknowledgement. Apple’s current HTML also embeds links from most provider names to the provider’s own site, official government portal, or original dataset page, making Apple’s document both the primary confirmation of the Apple Maps relationship and a useful upstream-source directory. Independent upstream verification was prioritized for the most legally consequential providers and license families rather than pretending that a generic provider homepage independently proves a confidential Apple supply contract.

For compactness, the tables use these source and rights codes:

| Code | Meaning |
|---|---|
| **A0** | Apple Acknowledgements, non-transit/general providers |
| **A1** | Apple Acknowledgements, first transit section |
| **A2** | Apple Acknowledgements, middle transit section |
| **A3** | Apple Acknowledgements, later transit section and revision date |
| **DEV** | Apple Developer Program License Agreement, Attachment 6 |
| **TT** | TomTom official Traffic/Traffic Incidents sources |
| **CORE** | CoreLogic/Cotality official parcel-data material |
| **MAX** | Maxar/Vantor official commercial and Open Data material |
| **OSM** | OpenStreetMap official copyright/license page |

License shorthand is deliberately conservative:

| Status | Meaning |
|---|---|
| **Open** | The notice expressly identifies an open license |
| **Prop.** | Proprietary, all-rights-reserved, explicit reuse restriction, or a commercial/permission-only arrangement is stated |
| **©/unspec.** | A copyright attribution appears but no public reuse license is stated in this notice |
| **Mixed** | An open upstream component appears inside a separately copyrighted or licensed aggregation |

The reuse column uses:

| Label | Meaning |
|---|---|
| **Source-direct** | Reuse may be available by obtaining the original dataset directly and following its upstream license |
| **Separate permission** | No reuse permission should be inferred from Apple’s attribution |
| **Check upstream** | The notice is insufficient to determine the exact terms |

In all cases, extracting the copy incorporated into Apple Maps remains subject to Apple’s own restrictions.

## Data-provider landscape

Apple Maps is best understood not as one monolithic cartographic database but as a service that combines Apple’s own mapping work with many externally sourced layers and specialist datasets. The acknowledgement itself demonstrates the breadth of that ecosystem.

```mermaid
flowchart TD
 A[Apple Maps data ecosystem]

 A --> M[Map / geospatial]
 A --> B[Places / business]
 A --> R[Roads / traffic]
 A --> T[Transit]
 A --> E[Environment / weather]
 A --> S[Specialized layers]

 M --> M1[OpenStreetMap]
 M --> M2[IGN / LINZ / swisstopo]
 M --> M3[Maxar / Intermap / Hexagon]
 M --> M4[US Census / USGS / GEBCO]

 B --> B1[Foursquare / Yelp / Tripadvisor]
 B --> B2[Yext / Localeze / Factual]
 B --> B3[Booking.com / Zomato / Tabelog]

 R --> R1[TomTom incidents]
 R --> R2[Haas Alert]
 R --> R3[One Network USA]
 R --> R4[TripService]

 T --> T1[Local transit agencies]
 T --> T2[Regional open-data portals]
 T --> T3[ITO World / Moovit / Swiftly]
 T --> T4[JTB / JR timetable publishers]

 E --> E1[NOAA / NWS]
 E --> E2[ECMWF / Met Office / DWD]
 E --> E3[JMA / ECCC / BOM]
 E --> E4[BreezoMeter / QWeather / EFFIS]

 S --> S1[CoreLogic parcels]
 S --> S2[EV charging networks]
 S --> S3[Kompass hiking]
 S --> S4[DMTI / Canada Post postal]
```

The categories above come directly from Apple’s expressly stated labels—“business listings,” “traffic incidents,” “charging station data,” “property parcel data,” “hiking data,” “weather models,” “weather station data,” “radar,” “severe weather alerts,” “air quality,” and “transit data”—plus the broader and less precise “map data” label.

## Master provider inventory

### Map, environment, places, traffic, and specialist data

Every provider or source entity in this table appears in the supplied notice/current Apple acknowledgement. “Map data” is retained when Apple does not specify the component more narrowly; the report does not silently reinterpret such credits as road geometry or satellite imagery.

| Provider / credited entity | Apple-attributed data or role | License/status in notice | Reuse implication | Source |
| --- | --- | --- | --- | --- |
| OpenStreetMap contributors | Map data | **Open – ODbL** | Source-direct; attribution + ODbL/share-alike | A0, OSM |
| TomTom | Traffic incidents | **Explicitly proprietary**; copyright/database/IP rights | Separate commercial license | A0, TT |
| Actonia Inc. | Business listings | ©/unspec. | Separate permission | A0 |
| Acxiom | Business listings | © 2015; unspec. | Separate permission | A0 |
| Ambita | Map data | ©/unspec. | Check upstream | A0 |
| Norwegian Mapping Authority / Kartverket | Map data | ©/unspec. in Apple notice | Check upstream | A0 |
| Geovekst | Map data | ©/unspec. | Check upstream | A0 |
| Norwegian municipalities, unnamed | Map data jointly with Ambita/Kartverket/Geovekst | Unspecified | Check exact municipality/source | A0 |
| Ancestry.com Operations Inc. | Business listings | ©/unspec. | Separate permission | A0 |
| Andes | Map data | © 2026; unspec. | Separate permission | A0 |
| Australian Government | Map data | ©/unspec. | Check particular dataset | A0 |
| Australian Government Dept. of Agriculture, Water and the Environment | Map data | **Open – CC BY 3.0 AU** | Source-direct + attribution | A0 |
| Autopass Inc. | Business listings | ©/unspec. | Separate permission | A0 |
| Başarsoft | Map data | ©/unspec. | Separate permission | A0 |
| Bookatable by Michelin | Business listings | ©/unspec. | Separate permission | A0 |
| Booking.com | Business listings | ©/unspec. | Separate permission | A0 |
| Boston Children’s Hospital | Vaccine/location business-listing data | **All rights reserved** | Separate permission | A0 |
| VaccineFinder.org | Vaccine/location business-listing data | **All rights reserved** | Separate permission | A0 |
| BreezoMeter | Air quality; fire polygons | ©/license not stated | Separate permission unless upstream terms say otherwise | A0 |
| British Columbia public-sector information, dataset/provider unspecified | Unspecified information | **Open Government Licence – BC** | Source-direct once dataset identified | A0 |
| State of California / CAL FIRE | Fire advisories | ©/unspec. | Check official fire-data terms | A0 |
| California State Parks | Map data | ©/unspec. | Check upstream | A0 |
| Government of Canada public-sector information, dataset unspecified | Unspecified information | **Open Government Licence – Canada** | Source-direct once dataset identified | A0 |
| Canadian Forest Service / Natural Resources Canada / CWFIS / Northern Forestry Centre | Wildfire/map information | © 2026; terms not stated in credit | Check CWFIS terms | A0 |
| CarCharging, Inc. / Blink | EV charging stations | ©/unspec. | Separate permission | A0 |
| Generalitat de Catalunya, Departament d’Interior | Map data | ©/unspec. | Check government portal | A0 |
| Causeway Technologies Ltd. | Map data | ©/unspec. | Separate permission | A0 |
| ChargePoint, Inc. | EV charging stations | ©/unspec. | Separate permission | A0 |
| Chatmeter | Business listings | ©/unspec. | Separate permission | A0 |
| CIRRANTiC | EV charging stations | ©/unspec. | Separate permission | A0 |
| City of Gold Coast | Map data | ©/unspec. in notice; official open-data portal linked | Check dataset-specific license | A0 |
| Clinia Health Inc. | Business listings | ©/unspec. | Separate permission | A0 |
| City of Yokohama | Takeout/delivery restaurant data | **Open – CC BY 4.0** | Source-direct + attribution | A0 |
| Closca Design S.L. | Map data | ©/unspec. | Separate permission | A0 |
| Commonwealth of Australia | Map data | **Open – CC BY 4.0** for this credited item | Source-direct + attribution | A0 |
| ConcreteDisciples.com | Map data | Terms not stated | Check upstream | A0 |
| Consistently | Business listings | ©/unspec. | Separate permission | A0 |
| CoreLogic | **U.S. property parcel data** | ©/commercial; no open license stated | Separate commercial license | A0, CORE |
| DAC Group | Business listings | ©/unspec. | Separate permission | A0 |
| Das Örtliche | Business listings | ©/unspec. | Separate permission | A0 |
| DataCentric | Map data | ©/unspec. | Separate permission | A0 |
| dataPlor, Inc. | Business listings | ©/unspec. | Separate permission | A0 |
| Department of Natural Resources Canada / CanVec | CanVec map data | **All rights reserved** in notice | Separate/check official terms | A0 |
| CGIAR Consortium for Spatial Information | SRTM terrain/elevation dataset | License not stated in Apple notice | Check original SRTM/CGIAR terms | A0 |
| Dianping | Business listings | ©/unspec. | Separate permission | A0 |
| Digital Advantage Corp. | Business listings | ©/unspec. | Separate permission | A0 |
| Digitale Medier 1881 AS | Business listings | ©/unspec. | Separate permission | A0 |
| Digital Maas Pty Ltd. | Business listings | ©/unspec. | Separate permission | A0 |
| Direção-Geral da Saúde, Portugal | Map data | ©/unspec. | Check government source | A0 |
| Dirección General de Tráfico, Spain | Map data | **Open – CC BY 4.0** | Source-direct + attribution | A0 |
| DLR e.V. | Geospatial/map source material, 2010–2014 | ©/unspec. | Separate/check source | A0 |
| Airbus Defence and Space GmbH | Geospatial/map source, 2017 | ©/unspec. | Separate license | A0 |
| DMTI Spatial Inc. | Map and postal data | Licensed/sub-licensed | Separate permission | A0 |
| Canada Post Corporation | Postal Code OM source underlying DMTI sublicense | **Proprietary/licensed** | Do not infer reuse | A0 |
| DNE – Ministère de l’Education Nationale, France | Map data | ©/unspec.; duplicated in notice | Check linked government dataset | A0 |
| DTG BV | Business listings | ©/unspec. | Separate permission | A0 |
| Easy.co.il Ltd. | Business listings | ©/unspec. | Separate permission | A0 |
| E-Mapping Solutions Sdn Bhd | Map data | ©/unspec. | Separate permission | A0 |
| European Space Agency | GlobCover source | © 2010; license unspecified here | Check GlobCover terms | A0 |
| UCLouvain | GlobCover source | ©/unspec. | Check dataset terms | A0 |
| Esri Community Maps contributors | Road-closure/community map data | **Open – CC BY 4.0** | Source-direct + attribution | A0 |
| European Environment Agency | Environmental map data | ©/unspec. | Check EEA reuse policy | A0 |
| Estonian Environmental Register | Environmental map data, dated 2021-01-01 | ©/unspec. | Check source | A0 |
| Land Burgenland | Environmental/map contribution | ©/unspec. | Check source | A0 |
| Land Kärnten | Same | ©/unspec. | Check source | A0 |
| Land Niederösterreich | Same | ©/unspec. | Check source | A0 |
| Land Oberösterreich | Same | ©/unspec. | Check source | A0 |
| Land Salzburg | Same | ©/unspec. | Check source | A0 |
| Land Steiermark | Same | ©/unspec. | Check source | A0 |
| Land Tirol | Same | ©/unspec. | Check source | A0 |
| Land Vorarlberg | Same | ©/unspec. | Check source | A0 |
| Stadt Wien | Same | ©/unspec. | Check source | A0 |
| Austrian Environment Agency | Aggregates the preceding environmental data | ©/unspec. | Check source/aggregation terms | A0 |
| European Union EFFIS | Fire/environmental map data | **Open – CC BY 4.0**, modified by Apple | Source-direct; attribute + note modifications | A0 |
| Evermaps | Business listings | ©/unspec. | Separate permission | A0 |
| Experian Australia Pty Ltd | Business listings | ©/unspec. | Separate permission | A0 |
| Factual | Business listings | ©/unspec. | Separate permission | A0 |
| Flickr | Shapefiles Public Dataset v1.0 | Dataset-specific terms not stated | Check Flickr dataset terms | A0 |
| Fogos.pt | Fire-source data | ©/unspec. | Check upstream | A0 |
| UK Food Standards Agency | Map data | Crown copyright | Check public-sector reuse terms | A0 |
| Foursquare | Business listings | ©/unspec. | Separate permission | A0 |
| Kompass Freytag & Berndt | **Hiking data** | Terms not stated | Separate permission | A0 |
| Galleria Borghese | Borghese Gallery/Museum content | “By concession/courtesy”; no general license | Separate permission | A0 |
| GasBuddy / OpenStore LLC | Data type **not specified** | **All rights reserved** | Separate permission | A0 |
| GEBCO Compilation Group | GEBCO 2019 Grid / bathymetric map data | License not stated in credit | Obtain from GEBCO and follow its terms | A0 |
| G.E. GEOMETRIKI Ltd. | Map data | ©/unspec. | Separate permission | A0 |
| GeoJunxion | Map data | ©/unspec. | Separate permission | A0 |
| GeoNames and contributors | Geographic-name/location data | License omitted from Apple credit | Obtain from GeoNames under source terms | A0 |
| Geoscape Australia | Geospatial/map products | Copyright/disclaimer expressly referenced | Check Geoscape terms | A0 |
| Geospatial Information Authority of Japan | Map data | ©/unspec. | Check Japanese government terms | A0 |
| GeoTechnologies, Inc. | Map data | ©/unspec. | Separate permission | A0 |
| GeoX | Map data | ©/unspec. | Separate permission | A0 |
| Ofek | Map data jointly with GeoX/Systematics | ©/unspec. | Separate permission | A0 |
| Systematics | Same | ©/unspec. | Separate permission | A0 |
| Globetech Co., Ltd. | Map data | ©/unspec. | Separate permission | A0 |
| Golden Pages (Ireland) | Business listings | ©/unspec. | Separate permission | A0 |
| Good Shepherd Engineering | Map data | ©/unspec. | Separate permission | A0 |
| Government of Ireland | Map data | Apple says **“CC BY 40”**; apparently intended 4.0 | Check exact linked dataset/license | A0 |
| South Australia Country Fire Service | Warnings/incidents, sourced from Dec. 3, 2021 onward | **CC BY 4.0** | Source-direct + attribution | A0 |
| Western Australia Dept. of Fire & Emergency Services | Fire/emergency map data | **CC BY 4.0** | Source-direct + attribution | A0 |
| GreatSchools, Inc. | “Data”; likely school-related but Apple does not specify | ©/unspec. | Separate permission | A0 |
| Gurunavi, Inc. | Business listings | ©/unspec. | Separate permission | A0 |
| Herold.at | Business listings | ©/unspec. | Separate permission | A0 |
| Haas Alert | **Roadway alerts** | Terms not stated | Separate permission | A0 |
| Hexagon | Map data | ©/unspec. | Separate permission | A0 |
| Hundred Times Maps Pte. Ltd. | Map data | ©/unspec. | Separate permission | A0 |
| iFoodie | Business listings | ©/unspec. | Separate permission | A0 |
| INEGI / DENUE | DENUE 2025 + map data; modified by Apple; no endorsement | ©/government terms not stated here | Obtain direct from INEGI | A0 |
| IGN – Institut national de l’information géographique et forestière | Map data | © 2026; terms not specified in notice | Check IGN dataset terms | A0 |
| Instituto Nacional de Pesquisas Espaci… / INPE | Map/fire-related source linked by Apple | Name truncated; ©/unspec. | Verify exact entity/dataset | A0 |
| Intermap | Map data | © 2012 | Separate permission unless dataset terms provide otherwise | A0 |
| Italiaonline | Business listings | ©/unspec. | Separate permission | A0 |
| Just Dial Ltd. | Business listings | ©/unspec. | Separate permission | A0 |
| Läkemedelsverket | Map data | **CC BY 4.0** | Source-direct + attribution | A0 |
| Lastmile Retail | Business listings | ©/unspec. | Separate permission | A0 |
| LinkMercado / TeleListas.net | Business listings | ©/unspec. | Separate permission | A0 |
| LINZ / Land Information New Zealand | Map data | **CC BY 3.0 NZ** in Apple’s specific credit | Source-direct under credited version | A0 |
| Localeze | Business listings | ©/unspec. | Separate permission | A0 |
| Localistico | Business listings | ©/unspec. | Separate permission | A0 |
| Local Knowledge | Business listings | ©/unspec. | Separate permission | A0 |
| Location3 | Business listings | ©/unspec. | Separate permission | A0 |
| Ayuntamiento de Madrid | Map data | ©/unspec. | Check municipal portal | A0 |
| Mapa GISrael | Israel map data | ©/unspec. | Separate permission | A0 |
| MapCity / Equifax | Map data | ©/unspec. | Separate permission | A0 |
| MapData Services Pty Ltd. | New Zealand mapping | ©/license referenced | Check contractual terms | A0 |
| PSMA | Underlying NZ/Australasian mapping source | License referenced | Check source license | A0 |
| MapIT MSC Sdn Bhd | Business listings | ©/unspec. | Separate permission | A0 |
| MapKing | Map data | ©/unspec. | Separate permission | A0 |
| Maplebear Inc. / Instacart | Business listings | ©/unspec. | Separate permission | A0 |
| MapMyIndia / CE Info Systems Pvt. Ltd. | Map data | ©/unspec. | Separate commercial license | A0 |
| Maponics LLC | **Neighborhood data** | ©/unspec. | Separate permission | A0 |
| Maxar Technologies, Inc. | Map data | ©/commercial; no open license identified | Separate commercial license | A0, MAX |
| MDA Information Systems, Inc. | Map data | ©/unspec. | Separate permission | A0 |
| Menufy.com LLC | Business listings | ©/unspec. | Separate permission | A0 |
| Metria | Map data | ©/unspec. | Separate permission | A0 |
| Milano Cortina 2026 | Map data | ©/unspec. | Check event/organizer terms | A0 |
| Milestone Inc. | Business listings | ©/unspec. | Separate permission | A0 |
| Ministère des Solidarités et de la Santé, France | Map data | Government dataset; exact license unstated | Check linked data.gouv.fr dataset | A0 |
| Ministério da Saúde, Portugal | **Unspecified “Data”** | Terms not stated | Verify role/dataset | A0 |
| Mobilosoft SPRL | Business listings | ©/unspec. | Separate permission | A0 |
| MomentFeed | Business listings | ©/unspec. | Separate permission | A0 |
| Nancy Milholland | Map data | **CC BY 4.0** | Source-direct + attribution | A0 |
| NASA | Unspecified geospatial source | U.S. federal government source | Source-direct where federal work; verify dataset | A0 |
| NASA Earth Observatory | Unspecified earth-observation source | Dataset/content-specific | Check original item | A0 |
| NOAA National Geophysical Data Center | Unspecified geophysical source | U.S. federal source | Source-direct where original federal work | A0 |
| National Geospatial-Intelligence Agency | VMAP0/material | U.S. government; special acknowledgement | Source-direct only from authoritative source | A0 |
| U.S. National Imagery and Mapping Agency, historical | Source materials for VMAP0 | Reproduced with permission; no endorsement | Check source provenance | A0 |
| U.S. Department of Defense | Mentioned as **non-endorsing**, not clearly a data supplier | N/A | Not a standalone reuse grant | A0 |
| National Land Survey of Finland | Topographic Database 2014 | License externally referenced | Obtain source + follow NLS license | A0 |
| NRG EV Services LLC / EVgo | EV charging stations | ©/unspec. | Separate permission | A0 |
| NTT Data Corporation | Map data | ©/unspec. | Separate permission | A0 |
| NYC Open Data | Map data | Open-data portal, precise dataset/license not stated | Source-direct after identifying dataset | A0 |
| The Oddle Company Pte. Ltd. | Business listings | ©/unspec. | Separate permission | A0 |
| Oi S.A. | Map data | ©/unspec. | Separate permission | A0 |
| One Network USA Inc. | **U.S. traffic data** | ©/unspec. | Separate permission | A0 |
| UK public-sector information, unspecified | Unspecified component | **Open Government Licence v3.0** | Source-direct when dataset identified | A0 |
| Ordnance Survey | Map data | Crown copyright/database right 2017 | Use only under applicable OS license | A0 |
| Royal Mail | Postal data | Copyright/database right 2017 | Separate/license-specific reuse | A0 |
| Commonwealth of Australia / OSDM | OSDM map data, 2012 | Used **with permission**; disclaimer | Check source terms | A0 |
| PagesJaunes S.A. | Business listings | ©/unspec. | Separate permission | A0 |
| Parkopedia Ltd. | Map data | ©/unspec. | Separate permission | A0 |
| Partoo | Business listings | ©/unspec. | Separate permission | A0 |
| PinMeTo | Business listings | ©/unspec. | Separate permission | A0 |
| Pitchup.com | Business listings | ©/unspec. | Separate permission | A0 |
| Placeable | Business listings | ©/unspec. | Separate permission | A0 |
| PositionTech | Business listings | ©/unspec. | Separate permission | A0 |
| Poste Italiane S.p.A. | Map data | ©/unspec. | Separate permission | A0 |
| Geolancer / Quadrant | Business listings | Terms not stated | Separate permission | A0 |
| Quandoo GmbH | Business listings | ©/unspec. | Separate permission | A0 |
| National Weather Service / NOAA | **Weather models, weather-station data, radar, severe-weather alerts** | U.S. federal source | Obtain direct from NOAA/NWS | A0 |
| Environment and Climate Change Canada | **Weather models, severe-weather alerts** | Government source; exact feed terms not stated here | Obtain direct under applicable Canada terms | A0 |
| Deutscher Wetterdienst | **Weather models** | Terms not specified here | Check DWD open-data/feed terms | A0 |
| UK Met Office | **Weather models and radar** | Terms not specified here | Check source/product license | A0 |
| ECMWF | **Weather models**, paired with Met Office in attribution | Terms not specified here | Check ECMWF dataset terms | A0 |
| Japan Meteorological Agency | **Weather models, station data, severe-weather alerts** | Government source; exact terms unstated | Check JMA terms | A0 |
| EUMETNET / Meteoalarm | **Severe-weather alerts** | Terms not stated | Check Meteoalarm terms | A0 |
| Australian Bureau of Meteorology | **Severe-weather alerts** | Government terms | Check BOM terms | A0 |
| QWeather | **Severe-weather alerts and air quality** | Terms not stated | Separate/check API license | A0 |
| Instituto Nacional de Meteorologia, Brazil | **Severe-weather alerts** | Government source | Check INMET terms | A0 |
| Thai Meteorological Department | **Severe-weather alerts** | Government source | Check upstream | A0 |
| India Meteorological Department | **Severe-weather alerts** | Government source | Check upstream | A0 |
| Servicio Meteorológico Nacional / CONAGUA | **Severe-weather alerts** | Government source | Check upstream | A0 |
| rcdb.com | Map data | ©/unspec. | Check upstream | A0 |
| Recargo, Inc. | Business listings | ©/unspec. | Separate permission | A0 |
| Regio Ltd. | Map data | ©/unspec. | Separate permission | A0 |
| RenderSEO | Business listings | ©/unspec. | Separate permission | A0 |
| Renzo Piano Building Workshop – Architects | Auditorium Parco della Musica attribution/content | No reusable-data license stated | Separate permission | A0 |
| Reputation.com | Business listings | ©/unspec. | Separate permission | A0 |
| Rio SEO | Business listings | ©/unspec. | Separate permission | A0 |
| Rocketdata | Business listings | ©/unspec. | Separate permission | A0 |
| Sadler Consultants Europe GmbH | Urban-access-regulation-related credited material; notice gives no data-type label | “Copyright and license” | Check source-specific terms | A0 |
| SemaConnect | EV charging stations | ©/unspec. | Separate permission | A0 |
| Sensis | Business listings | © 2020; unspec. | Separate permission | A0 |
| Shobunsha Publications, Inc. | Map data | ©/unspec. | Separate permission | A0 |
| Sim Partners | Business listings | ©/unspec. | Separate permission | A0 |
| Slice Solutions Inc. / Slice | Business listings | ©/unspec. | Separate permission | A0 |
| SolvHealth | Business listings | ©/unspec. | Separate permission | A0 |
| SpotHero, Inc. | Business listings | ©/unspec. | Separate permission | A0 |
| SPPIF-CONAFOR | Map/forest data | ©/unspec. | Check source terms | A0 |
| CONABIO | Joint forest/map source | ©/unspec. | Check Mexican government terms | A0 |
| NSW Rural Fire Service | Fire/emergency map data | **CC BY 4.0** | Source-direct + attribution | A0 |
| Queensland Fire and Emergency Services | Fire/emergency map data | **CC BY 4.0** | Source-direct + attribution; verify Apple hyperlink | A0 |
| Statistics Canada | Dataset/type not specified | Terms not stated in notice | Identify exact dataset first | A0 |
| StudioSit SA | Map data | ©/unspec. | Separate permission | A0 |
| SweetIQ | Business listings | ©/unspec. | Separate permission | A0 |
| Swisscom Directories AG | Business listings | ©/unspec. | Separate permission | A0 |
| swisstopo | Map data | ©; no license identified here | Check specific swisstopo product terms | A0 |
| Tabelog | Business listings | ©/unspec. | Separate permission | A0 |
| Terra Mapping The Globe S.A. | Map data | ©/unspec. | Separate permission | A0 |
| Texas Parks and Wildlife Department – State Parks Division | Map data | State-government source; terms not stated | Check source terms | A0 |
| Top Local Manager | Business listings | ©/unspec. | Separate permission | A0 |
| Tripadvisor | Business listings | ©/unspec. | Separate permission | A0 |
| TripService B.V. | **Traffic data** | ©/unspec. | Separate permission | A0 |
| Trust for Public Land | Map-data source | Terms not stated | Check TPL data terms | A0 |
| Uberall | Business listings | ©/unspec. | Separate permission | A0 |
| UNAVCO | Map/geodetic data | ©/unspec. | Check EarthScope/UNAVCO terms | A0 |
| EarthScope Consortium | Joint geodetic/map source | ©/unspec. | Check source | A0 |
| U.S. Census Bureau | **TIGER/Line files** | Original U.S.-government works not claimed as protected by Apple | Source-direct from Census | A0 |
| U.S. Department of State | Map/geopolitical source | U.S.-government source | Obtain direct; verify dataset | A0 |
| U.S. Geological Survey | Map/geospatial source | U.S.-government source | Obtain direct | A0 |
| Vejdirektoratet | Map data | **CC BY 4.0** | Source-direct + attribution | A0 |
| Victoria Dept. Environment, Land, Water & Planning | Map data | **CC BY 4.0** | Source-direct + attribution | A0 |
| Where 2 Get It / Brandify | Business listings | ©/unspec. | Separate permission | A0 |
| Yell | Business listings | ©/unspec. | Separate permission | A0 |
| Yellow Pages Group Corp. | Business listings | ©/unspec. | Separate permission | A0 |
| Yellow Pages Turkey | Business listings | ©/unspec. | Separate permission | A0 |
| Yelp | **Reviews** | ©/unspec. | No independent reuse from Apple | A0 |
| Yext, Inc. | Business listings | ©/unspec. | Separate permission | A0 |
| Zomato | Business listings | ©/unspec. | Separate permission | A0 |

Apple’s statement that it claims no protection in “original U.S. Government works” is consistent with 17 U.S.C. §105’s general rule that U.S. copyright protection is unavailable for works of the United States Government, subject to statutory nuances and the possibility that federal products contain third-party material.

A further licensing nuance appears with LINZ: Apple’s specific attribution still says **CC BY 3.0 New Zealand**, whereas LINZ’s current general licensing guidance says almost all LINZ Data Service data is now supplied under **CC BY 4.0 International**. That does not justify silently upgrading Apple’s credited dataset to the newer license; a reuser should inspect the exact original dataset and version.

### Transit providers

The transit section is geographically much more granular. Apple expressly identifies local or regional scope for most feeds, and in several cases distinguishes schedule, geographic and real-time information.

| Provider / source | Geographic or functional role in notice | License/status stated by Apple | Reuse implication | Source |
| --- | --- | --- | --- | --- |
| MTC / 511.org | San Francisco Bay Area transit | Terms unstated | Check MTC feed license | A1 |
| 511 NY | AirTrain JFK; Westchester County transit | Terms unstated | Check 511 NY terms | A1 |
| AAATA / TheRide | Scheduling, geographic and real-time transit data | **By permission** | Separate permission | A1 |
| AC Transit | Alameda County, California | **CC BY 3.0** | Source-direct + attribution | A1 |
| ACT Government | Canberra | Terms unstated | Check government terms | A1 |
| ACTV | Venice | Terms unstated | Check operator terms | A1 |
| Adelaide Metro | Adelaide | **CC BY 4.0** | Source-direct + attribution | A1 |
| AMB Barcelona | Barcelona | Terms unstated | Check upstream | A1 |
| Alliance Atlantique | Parthenay, France | Official data.gouv.fr source linked | Check dataset license | A1 |
| Amelys | Montargis, France | data.gouv.fr-linked | Check dataset license | A1 |
| Ametis | Amiens, France | data.gouv.fr-linked | Check dataset license | A1 |
| Municipality of Anchorage | Anchorage | Terms unstated | Check municipal data terms | A1 |
| Arvin Transit | Arvin, California | **CC BY 4.0** | Source-direct + attribution | A1 |
| Astuce | Rouen, France | data.gouv.fr-linked | Check dataset license | A1 |
| Auckland Transport | Auckland | Terms unstated | Check AT open-data terms | A1 |
| Azienda Napoletana Mobilità | Naples | Terms unstated | Check municipal/operator terms | A1 |
| baybus | New Zealand | Terms unstated | Check upstream | A1 |
| BC Transit | British Columbia | Terms unstated in line | Check BC Transit/Open Government terms | A1 |
| Bibus | Brest, France | data.gouv.fr-linked | Check dataset license | A1 |
| Bloomington Transit | Indiana | Terms unstated | Check GTFS terms | A1 |
| Châteauroux Métropole | Châteauroux, France | data.gouv.fr-linked | Check dataset license | A1 |
| Chicago Transit Authority | Chicago | Terms unstated in Apple notice | Check CTA Developer Center terms | A1 |
| City of Annapolis | Annapolis, Maryland | Official open-data portal linked | Check dataset license | A1 |
| City of Brampton | Brampton, Ontario | **CC BY 4.0** | Source-direct + attribution | A1 |
| City of Brandon | Brandon, Manitoba | Official open-data portal linked | Check terms | A1 |
| City of Burlington | Burlington, Ontario | Terms unstated | Check city terms | A1 |
| City of Calgary / Calgary Transit | Calgary | **Open Government License** | Source-direct + attribution | A1 |
| City of Edmonton | Edmonton | Official open-data source linked | Check city open-data license | A1 |
| City of Grand Prairie / Grande Prairie | Alberta | “under licence” | Check exact city/license; spelling should be verified | A1 |
| City of Guelph | Guelph | Terms unstated | Check city open data | A1 |
| Hamilton Street Railway / City of Hamilton | Hamilton | **City open-data license** | Source-direct under city terms | A1 |
| City of Las Palmas de Gran Canaria | Spain | Terms unstated | Check city source | A1 |
| City of Mississauga / MiWay | Mississauga | Terms unstated | Check city open-data terms | A1 |
| City of Moncton | Moncton | Terms unstated | Check city terms | A1 |
| City of Phoenix | Phoenix | Official open-data source linked | Check source license | A1 |
| City of Regina | Regina | Terms unstated | Check city terms | A1 |
| City of St. Albert | St. Albert | Terms unstated | Check city terms | A1 |
| City of Saint John | Saint John | **Open Government License** | Source-direct + attribution | A1 |
| San Francisco Municipal Transportation Agency / City & County of San Francisco | San Francisco | **Nonexclusive, limited, revocable license** | Do not assume open redistribution | A1 |
| City of Santa Monica | Santa Monica | **ODC Attribution License** | Source-direct + attribution | A1 |
| City of Vienna | Vienna | Austrian open-data portal linked | Check exact source license | A1 |
| Clermont Auvergne Métropole | Clermont, France | data.gouv.fr-linked | Check dataset license | A1 |
| Collectivité de Corse | Corsica | Official regional data portal linked | Check license | A1 |
| Communauté d’Agglomération de Nevers | Nevers | data.gouv.fr-linked | Check dataset license | A1 |
| Communauté d’Agglomération du Pays Ajaccien | Pays Ajaccien | data.gouv.fr-linked | Check dataset license | A1 |
| Communauté d’Agglomération Royan Atlantique | Royan Atlantique | data.gouv.fr-linked | Check dataset license | A1 |
| Communauté de Communes de l’Ouest Vosgien | Ouest Vosgien | data.gouv.fr-linked | Check dataset license | A1 |
| Communauté Urbaine d’Arras | Arras | data.gouv.fr-linked | Check dataset license | A1 |
| Connect-Fahrplanauskunft GmbH | Lower Saxony and Bremen | Terms unstated | Check provider terms | A1 |
| Consell Insular d’Eivissa | Ibiza | Terms unstated | Check source | A1 |
| Consell Insular de Menorca | Menorca | Terms unstated | Check source | A1 |
| Consorci Transports Mallorca | Mallorca | Terms unstated | Check source | A1 |
| CRTA | Corpus Christi, Texas | Terms unstated | Check GTFS terms | A1 |
| CRTM | Madrid | Terms unstated | Check regional open-data terms | A1 |
| CTM SpA | Italy/Cagliari | Terms unstated | Check operator terms | A1 |
| CTS | Strasbourg | data.gouv.fr-linked | Check dataset license | A1 |
| C-TRAN | Vancouver, Washington | **By permission** | Separate permission | A1 |
| CUTR-at-USF | Transit data | **Apache License 2.0** stated by Apple | Source-direct subject to exact dataset scope | A1 |
| De Lijn | Belgian public-transport data | “reused under license” | Check exact license | A1 |
| Digitransit | Finland | Terms unstated | Check Digitransit license | A1 |
| DiviaMobilités | Dijon | data.gouv.fr-linked | Check dataset license | A1 |
| EasyWay | Transit data; location not specified in credit | Terms unstated | Verify geographic scope and license | A1 |
| EMT Madrid | Madrid | Official open-data source linked | Check EMT terms | A1 |
| Entur | Norway | Official Norwegian data portal linked | Check license | A1 |
| Envia | France | data.gouv.fr-linked | Check dataset/license | A1 |
| Environment Canterbury | Canterbury | **CC BY 4.0** | Source-direct + attribution | A1 |
| Estonian Road Administration | Estonia | Terms unstated | Check government terms | A2 |
| Estérel Côte d’Azur Agglomération | Côte d’Azur | data.gouv.fr-linked | Check license | A2 |
| Eurométropole de Metz | Metz | data.gouv.fr-linked | Check license | A2 |
| Eurostar International Ltd. | Eurostar | data.gouv.fr source linked | Check exact license/rights | A2 |
| Fairfax Connector | Fairfax, Virginia | Provided “in part” | Check source terms | A2 |
| Ferrocarrils de la Generalitat de Catalunya | Barcelona | **Checked daily**; license not stated | Check FGC terms | A2 |
| Fetranspor | Rio de Janeiro | “in part … under license” | Separate/check contractual terms | A2 |
| Fil Bleu | Tours | data.gouv.fr-linked | Check license | A2 |
| Filibus | Chartres | data.gouv.fr-linked | Check license | A2 |
| FGV | Valencia | Terms unstated | Check operator terms | A2 |
| Fluo Grand Est | Grand Est | data.gouv.fr-linked | Check license | A2 |
| Fort Worth Transportation Authority / The T | Fort Worth | Terms unstated | Check successor/provider GTFS terms | A2 |
| Gobierno de Navarra | Navarra | Official open-government source | Check dataset license | A2 |
| Gobierno Vasco | Basque Country | **CC BY 4.0** | Source-direct + attribution | A2 |
| Government of Catalonia | Catalonia | Terms unstated | Check source license | A2 |
| Gradski Parking | Šibenik | **Croatian Open License** for public-authority information | Source-direct under referenced license | A2 |
| Grand Avignon | Grand Avignon | data.gouv.fr-linked | Check dataset license | A2 |
| Grand Besançon Métropole | Besançon | data.gouv.fr-linked | Check dataset license | A2 |
| Greater Cleveland Regional Transit Authority | Ohio/Cleveland | Terms unstated | Check GTFS terms | A2 |
| Greater Sudbury Transit | Sudbury | Terms unstated | Check city terms | A2 |
| Greater Wellington Region Council / Metlink | New Zealand | Official open-data source linked | Check source license | A2 |
| GTT | Turin | Terms unstated | Check operator terms | A2 |
| Halifax | Halifax, Nova Scotia | **Open Government License** | Source-direct + attribution | A2 |
| Hillsborough Area Regional Transit Authority | Tampa | Terms unstated | Check GTFS license | A2 |
| HSL | Helsinki | Terms unstated in Apple notice | Check HSL open-data license | A2 |
| HVV | Hamburg | Government transparency portal linked | Check source license | A2 |
| Ilévia | Lille | data.gouv.fr-linked | Check source license | A2 |
| ITO World Ltd. | Great Britain and Ireland transit aggregation | **All rights reserved** on ITO layer; open upstream components | Mixed; do not infer right to ITO compilation | A2 |
| Arriva UK Bus | Partner/source for ITO World | Terms not separately stated | Check upstream | A2 |
| Go-Ahead Group | Information source for ITO World | Terms not separately stated | Check upstream | A2 |
| UK public-sector sources inside ITO GB feed | Great Britain transit | **OGL v2.0** upstream | Source-direct only from upstream source | A2 |
| Irish National Transport Authority | Upstream Irish public-sector transit data | **CC BY 4.0 International** | Source-direct from NTA | A2 |
| IZILO | Lorient | data.gouv.fr-linked | Check dataset license | A2 |
| Jakdojade | Transit data | ©/terms unstated | Separate/check provider license | A2 |
| Jorudan | Japan | © transit data | No open license stated | A2 |
| JTB | Japanese railroad timetable source | **Unauthorized use prohibited under applicable license** | Separate permission | A2 |
| Keolis Menton Riviera | Riviera Française | data.gouv.fr-linked | Check dataset license | A2 |
| King County | Greater Seattle | **By permission** | Check King County terms; do not infer blanket reuse | A2 |
| Kingston Transit | Kingston, Ontario | Terms unstated | Check city terms | A2 |
| LADOT / Los Angeles Dept. of Transportation | Los Angeles | Terms unstated | Check city open-data/GTFS terms | A2 |
| Liikennevirasto | Finland | Official developer source linked | Check license/current successor | A2 |
| Lignes d’Azur | Nice | data.gouv.fr-linked | Check dataset license | A2 |
| Lisbon Open Data Portal | Lisbon | Open-data source | Check dataset-specific license | A2 |
| Lothian | Edinburgh-area transit | Terms unstated | Check provider | A2 |
| Edinburgh Trams | Edinburgh transit | Terms unstated | Check provider | A2 |
| Lyneo | France | data.gouv.fr-linked | Check dataset license | A2 |
| Massachusetts Department of Transportation | Boston area | Terms unstated | Check MassDOT open-data terms | A2 |
| MCTS | Milwaukee | Terms unstated | Check GTFS license | A2 |
| MDV GmbH | Germany timetable | **No guarantee**; license unspecified | Check provider terms | A2 |
| NASA GmbH | Germany timetable jointly with MDV; **not the U.S. space agency** | Terms unstated | Verify entity/terms | A2 |
| METRA | Chicago commuter rail | Terms unstated | Check Metra terms | A2 |
| Metro / Environment Canterbury transport service | Christchurch and Timaru | Terms unstated in these lines | Check NZ source terms | A2 |
| Washington Metropolitan Area Transit Authority | Washington, D.C. area | Terms unstated | Check WMATA developer terms | A2 |
| Metrolinx | Ontario | **By permission**, express accuracy/currency disclaimer | Separate/check terms | A2 |
| METRO Houston | Houston route and arrival data | **By permission** | Separate/check developer license | A2 |
| Metropolitan Transportation Authority | New York | Logo/trademark **used with permission**; transit-data role not separately described in that line | Check MTA data terms | A2 |
| La Métropole Mobilité | Aix-Marseille-Provence/Bouches-du-Rhône | data.gouv.fr-linked | Check license | A2 |
| Michiana Area Council of Governments | Indiana | Terms unstated | Check regional feed terms | A2 |
| Town of Milton | Milton, Ontario | **Open Government Licence** | Source-direct + attribution | A2 |
| Ministry of Transportation of Israel | Israel | Data provided; terms unstated | Check government license | A2 |
| Moovit | Transit data | Terms unstated | Separate commercial license likely required | A2 |
| Movilidad Granada | Granada | Terms unstated | Check source | A2 |
| Municipality of Lecce | Lecce | Official open-data portal linked | Check license | A2 |
| Municipality of Palermo | Palermo | Official open-data portal linked | Check license | A2 |
| Municipality of Santander | Santander | Official open-data portal linked | Check license | A2 |
| MVV | Germany/Munich region | Terms unstated | Check open-data terms | A2 |
| Network Rail Infrastructure Ltd. | Great Britain rail information | Copyright/proprietary attribution | Check rail-data terms | A2 |
| National Rail Enquiries | Powers/display source for Network Rail information | Terms unstated | Separate/check terms | A2 |
| NJ Transit | New Jersey | Terms unstated | Check developer/GTFS terms | A2 |
| New York City DOT | Staten Island Ferry | Government data with modification/signage disclaimer | Check NYC open-data terms | A3 |
| Niagara Region | Ontario | **Open Government Licence** | Source-direct + attribution | A3 |
| NVBW | Baden-Württemberg | Transit data | Check NVBW terms | A3 |
| OpenStreetMap contributors | Certain map data within NVBW-related material | **ODbL** | Source-direct under ODbL | A3, OSM |
| NWL | Germany | Official transit open-data portal linked | Check license | A3 |
| Oahu Transit Services / TheBus | Oahu | Terms unstated | Check feed terms | A3 |
| Oise Mobilité | Oise, France | data.gouv.fr-linked | Check license | A3 |
| City of Ottawa | Ottawa | **Open Government License** | Source-direct + attribution | A3 |
| Ondéa CTLB | Aix-les-Bains/Lac du Bourget | data.gouv.fr-linked | Check license | A3 |
| Open Toscana | Tuscany | Official open-data portal | Check specific license | A3 |
| PART | North Carolina | Terms unstated | Check GTFS terms | A3 |
| Pau Béarn Pyrénées Mobilités | Pau | data.gouv.fr-linked | Check license | A3 |
| Piemonte Region Government | Piemonte | Official open-data portal | Check dataset license | A3 |
| Pinpoint | Santa Cruz, California | **CC BY 4.0** | Source-direct + attribution | A3 |
| Port Authority of Allegheny County | Pittsburgh | Terms unstated | Check current agency/open-data terms | A3 |
| Public Transportation Open Data Center | Japan | Transit data; accuracy/integrity disclaimer | Check PTODC terms | A3 |
| Queensland Government | Queensland | **CC BY 4.0** | Source-direct + attribution | A3 |
| Région des Pays de la Loire | Pays de la Loire | data.gouv.fr-linked | Check license | A3 |
| Regione Autònoma de Sardegna | Sardinia | Terms unstated | Check regional terms | A3 |
| Regione Calabria | Calabria | Terms unstated | Check regional terms | A3 |
| Rejseplanen | Denmark | Terms unstated | Check provider/open-data terms | A3 |
| Renfe | Catalonia/Spain | **CC BY 4.0** | Source-direct + attribution | A3 |
| Rhein-Neckar-Verkehr GmbH | Rhein-Neckar | Official open-data source linked | Check license | A3 |
| Rider Transit | Concord/Kannapolis | **CC BY 3.0** | Source-direct + attribution | A3 |
| La Roche-sur-Yon Agglomération | La Roche-sur-Yon | data.gouv.fr-linked | Check license | A3 |
| Roma Mobilità | Rome | Terms unstated | Check open-data terms | A3 |
| PSTA | St. Petersburg, Florida | Terms unstated | Check GTFS terms | A3 |
| Grand River Transit / Regional Municipality of Waterloo | Waterloo Region | “under licence” | Check exact regional license | A3 |
| Réseau de transport métropolitain | Greater Montreal | **By permission** | Separate/check terms | A3 |
| Roam Transit | Banff | Official open-data portal linked | Check license | A3 |
| Center for Mobility Equity | Maryland | Transit data | Terms not stated; role should be verified | A3 |
| RTC | Québec City | Terms unstated | Check open-data terms | A3 |
| RTA Dubai | Dubai | Terms unstated | Check RTA terms | A3 |
| Saint-Etienne Métropole | Saint-Etienne | data.gouv.fr-linked | Check license | A3 |
| Santa Cruz Metropolitan Transit District | Santa Cruz | **CC BY 4.0** | Source-direct + attribution | A3 |
| San Joaquin RTD | Stockton / San Joaquin | **CC BY 3.0 Unported** | Source-direct + attribution | A3 |
| SAMTD / Cherriots | Salem, Oregon | **SAMTD Data License Agreement** | Follow agency-specific agreement | A3 |
| SBB / Swiss open transport data | Switzerland | Official open-transport portal linked | Check dataset terms | A3 |
| Sète Agglopole Méditerranée | Sète | data.gouv.fr-linked | Check license | A3 |
| SETRAM | Le Mans | data.gouv.fr-linked | Check license | A3 |
| Société de Transport de Lévis | Lévis | Terms unstated | Check agency terms | A3 |
| Start Romagna | Romagna | Terms unstated | Check agency terms | A3 |
| STIB | Brussels | Official open-data portal linked | Check license | A3 |
| STM | Montreal | **By permission** | Separate/check terms | A3 |
| STO | Gatineau | Terms unstated | Check agency terms | A3 |
| Strætó BS | Iceland | Terms unstated | Check Icelandic feed terms | A3 |
| STTR | Québec, Canada | **CC BY 4.0** | Source-direct + attribution | A3 |
| STS | Sherbrooke | Terms unstated | Check source | A3 |
| Swiftly, Inc. | Transit data | Commercial-provider terms unstated | Separate permission | A3 |
| Syndicat mixte Atoumod | Lisieux | data.gouv.fr-linked | Check license | A3 |
| TAC | Châtellerault | data.gouv.fr-linked | Check license | A3 |
| Tango | Nîmes | data.gouv.fr-linked | Check license | A3 |
| TAO | Orléans | data.gouv.fr-linked | Check license | A3 |
| TBM | Bordeaux | data.gouv.fr-linked | Check license | A3 |
| TEC | Wallonia | Terms unstated | Check operator terms | A3 |
| Transport for London | London | **TfL Open Data** | Source-direct under TfL terms | A3 |
| Ordnance Survey | Component of TfL-related map data | Crown copyright/database rights | Subject to OS rights | A3 |
| Geomni UK | Component of TfL-related map data | © and database rights 2026 | Separate permission | A3 |
| TMB | Barcelona | **Checked daily**; license not stated | Check TMB terms | A3 |
| Town of Oakville | Oakville, Ontario | **Open Government Licence** | Source-direct + attribution | A3 |
| TPER | Bologna | Terms unstated | Check operator terms | A3 |
| Trafi | Transit data | Terms unstated | Separate/check provider license | A3 |
| Trafiklab.se | Sweden | Transit data platform | Check dataset/API terms | A3 |
| Transdev GMVA Mobility / Kicéo | Vannes | data.gouv.fr-linked | Check license | A3 |
| Transit Windsor | Windsor | Terms unstated | Check city open-data terms | A3 |
| TransLink | Queensland | Terms unstated in line | Check Queensland feed terms | A3 |
| Transperth | Perth | Terms unstated | Check WA transport terms | A3 |
| Transport for NSW | Greater Sydney | Official open-data portal linked | Check dataset terms | A3 |
| Transportation News Co., Ltd. | Publisher of August 2026 **JR Timetable** | **No reprinting/duplication/processing without permission** | Separate permission | A3 |
| Transportes Interurbanos de Tenerife | Tenerife | Terms unstated | Verify provider/open-data terms | A3 |
| Trenitalia | Italy | Terms unstated | Check operator terms | A3 |
| Trentino Trasporti SpA | Trentino/Italy | Terms unstated | Check operator terms | A3 |
| TUL | Laon | data.gouv.fr-linked | Check license | A3 |
| TUS | Soissons | data.gouv.fr-linked | Check license | A3 |
| Utah Transit Authority | Utah | Terms unstated | Check UTA developer terms | A3 |
| VAG | Freiburg | Terms unstated | Check operator terms | A3 |
| Valencia City Council | Valencia | Terms unstated on first credit | Check municipal source | A3 |
| Ayuntamiento de València | Valencia | **CC BY 4.0** | Source-direct + attribution | A3 |
| Vectalia Movilidad Cáceres | Cáceres | Terms unstated | Check provider | A3 |
| VBB Verkehrsverbund Berlin-Brandenburg | Berlin | **CC BY 3.0 DE**, adapted for Apple Maps; no warranty | Source-direct under VBB source terms | A3 |
| Verkehrsverbund Großraum Nürnberg / VGN | Nürnberg | Terms unstated | Check open-data terms | A3 |
| VIA Metropolitan Transit | San Antonio | Terms unstated | Check GTFS/developer terms | A3 |
| Vichy Communauté | Vichy | data.gouv.fr-linked | Check license | A3 |
| State of Victoria | Victoria transit | **CC BY 4.0 Australia** | Source-direct + attribution | A3 |
| Vitalis / Grand Poitiers | Grand Poitiers | Official open-data source linked | Check license | A3 |
| Frankfurt transit source, provider **not named** | Frankfurt | “Creative Commons 4.0” without exact CC variant/provider | **Ambiguous—verify before reuse** | A3 |
| VMT GmbH | Germany/Thuringia | Terms unstated | Check provider terms | A3 |
| VRN | Germany | Terms unstated | Check provider terms | A3 |
| VRR AöR | Rhine-Ruhr | German open-transit portal linked | Check license | A3 |
| VRS GmbH | Germany | Terms unstated | Check source | A3 |
| Verkehrsverbund Oberelbe / VVO | Oberelbe | Terms unstated | Check source | A3 |
| VVS | Stuttgart | Terms unstated | Check source; Apple hyperlink appears questionable | A3 |
| Waltti | Finland | Official open-data portal linked | Check license | A3 |
| ZOU! | Région Sud, France | data.gouv.fr-linked | Check dataset license | A3 |


The open-license terminology has materially different consequences. **CC BY 4.0** generally permits sharing and adaptation, including commercially, provided attribution and other license conditions are satisfied. The **ODC Attribution License** permits sharing, modification and use of a database subject principally to attribution requirements. **ODbL**, by contrast, includes attribution and a database share-alike requirement for publicly used adapted databases. The UK **Open Government Licence** is an open reuse regime rather than a simple copyright reservation, while Canada’s Open Government Licence similarly permits commercial and noncommercial reuse subject to its conditions and exceptions.

## Licensing architecture and practical reuse consequences

The core legal architecture can be thought of as **two stacked rights layers**: the upstream provider’s rights in its source dataset and Apple’s contractual/IP rights in the Apple Maps service and its composite Map Data. Possessing rights at one layer does not automatically remove obligations at the other.

### Open-source and open-government inputs

OpenStreetMap is the clearest example. OSM expressly describes itself as open data under the ODbL and permits copying, distribution and adaptation subject to attribution and share-alike requirements. Apple complies at the service level by displaying the OSM attribution. A developer wanting a reusable road or place database should therefore acquire OSM data from OSM—not reconstruct an OSM-derived subset by scraping Apple Maps.

The same principle applies to CC BY and governmental open-data inputs. CC BY 4.0 allows both commercial and noncommercial sharing/adaptation with attribution, and Canada’s Open Government Licence broadly permits commercial and noncommercial reuse. These are potentially excellent upstream sources for a developer’s own mapping product, but the reusable object is the **originally published government dataset**, not necessarily Apple’s normalized, conflated, corrected or transformed version of it.

This matters particularly where Apple says that source data has been **modified**. EFFIS and INEGI are examples. An open license can govern the source material, but Apple may have performed transformation, matching, conflation, filtering or other operations. The safest provenance path is therefore original source → documented transformation by the developer, rather than Apple display → reverse extraction.

### TomTom, CoreLogic, Maxar, and other proprietary layers

**TomTom** presents the clearest restriction because Apple expressly uses the word “proprietary” and explicitly invokes copyright, database rights and other intellectual-property rights. TomTom’s own documentation describes Traffic Incidents as real-time information covering observed congestion, closures, lane closures, construction and crashes and makes it available through commercial traffic APIs. A company needing equivalent raw traffic incidents should license TomTom—or another provider—directly rather than attempting to harvest Apple’s incident layer.

**CoreLogic** is equally important for parcel data. Apple’s credit is unusually precise: “Property parcel data for USA.” CoreLogic’s current official product material describes nationwide U.S. parcel boundaries and standardized property attributes and makes access a commercial offering. Consequently, visible parcel information in Apple Maps should not be treated as a free cadastral export. Developers who need parcel geometry should obtain it from county/state open data where available or license CoreLogic/Cotality or another parcel provider.

**Maxar** requires slightly more caution in description. Apple calls its contribution simply “map data,” so the Apple notice alone does **not** establish exactly which Maxar products or layers Apple uses. Maxar’s official catalog confirms that its business encompasses high-resolution satellite imagery and spatial-intelligence products, so imagery is a plausible component, but that inference should not be transformed into a claim that every Apple satellite tile is Maxar imagery. Maxar separately publishes selected disaster-response imagery through an Open Data program under CC BY-NC 4.0; because Apple does not identify its credited Maxar data as belonging to that program, that special open-data permission cannot safely be applied to Apple’s Maxar-sourced layer.

The same presumption against implied reuse should apply to the large business-listing ecosystem—Yext, Foursquare, Tripadvisor, Booking.com, Localeze, Yelp, Factual, PagesJaunes, Yellow Pages providers, Zomato, Tabelog and others. Apple tells us that they supply listing or review data but generally publishes no downstream public license for those records. The attribution therefore confirms provenance, not a right to build a competing places database from Apple’s displayed results.

### Apple’s own restrictions on developers

Apple defines “Map Data” broadly in its Developer Program agreement to include imagery, terrain, coordinates, transit data, points of interest and traffic data. Its additional Apple Maps terms say developers may access it only through MapKit, Apple Maps Server API or MapKit JS as applicable.

The agreement prohibits bulk downloads or feeds, extraction, scraping or reutilization of Map Data; prohibits constructing a secondary or derived database; prohibits using or comparing Apple data to create or improve another mapping service; restricts copying, modification and public display; and generally bars caching, prefetching or storage other than temporary, limited storage necessary for permitted Apple Maps use. It also requires partner/licensor notices to remain intact.

Apple’s general Maps Terms independently prohibit copying, extracting, scraping or reutilizing the service, unauthorized bulk downloads, database creation, model training from Apple Maps content, unauthorized caching, and resale or redistribution of the service.

For practical engineering purposes, that means:

| Proposed use | Assessment |
|---|---|
| Display Apple Maps through authorized MapKit/MapKit JS functionality | Generally within the intended developer model, subject to Apple’s terms |
| Store thousands of Apple geocoding/POI responses as a permanent local database | Generally inconsistent with Apple’s restrictions on secondary databases and caching |
| Scrape Apple Maps to reconstruct restaurant listings | Prohibited by Apple’s extraction/scraping terms, regardless of which upstream listing company supplied a record |
| Extract OSM-derived features from Apple because OSM itself is open | Wrong provenance path; obtain OSM directly instead. OSM is reusable under ODbL, but Apple’s service extraction restrictions still apply |
| Download a CC BY government GTFS feed directly from the transit authority | Potentially permissible under the source license, independently of Apple Maps |
| Reuse TomTom incidents observed in Apple Maps as a commercial feed | No; Apple expressly identifies the source as proprietary. License independently |
| Export CoreLogic parcel boundaries seen through Apple | No public reuse right is identified; obtain public assessor data or commercial parcel rights independently |
| Copy Maxar-derived imagery from Apple Maps | No open right is established by the acknowledgement; license imagery separately |

This is a licensing analysis, not individualized legal advice; actual rights can also depend on the precise dataset, jurisdiction, contractual relationship and intended use.

## Ambiguities, anomalies, and versioning checks

Several entries deserve follow-up rather than confident interpretation.

**Unspecified “map data.”** Apple uses this phrase for providers ranging from national mapping agencies to health ministries, fire authorities, geospatial corporations, parks departments and imagery companies. The term does not tell us whether a provider supplied roads, building footprints, imagery, terrain, boundaries, addresses, hazards or some other layer. A definitive technical provenance analysis would need dataset-level identifiers or contracts not disclosed here.

**Unspecified data entirely.** GasBuddy/OpenStore is credited only with copyright; GreatSchools is credited simply as “Data”; Portugal’s Ministry of Health says “Data provided”; NASA/NASA Earth Observatory/NOAA NGDC are listed without a single explicit layer description; Statistics Canada receives a bare credit; the Center for Mobility Equity is identified as a Maryland transit source without terms; and Frankfurt transit is attributed to “Creative Commons 4.0” without naming the provider or even the exact CC license variant.

**Standalone open-government clauses.** “Open Government Licence – British Columbia,” “Open Government License – Canada,” and “public sector information licensed under the Open Government License v3.0” occur without an exact adjacent dataset name. Their existence establishes that some Apple Maps inputs use those regimes, but not which specific feature should be extracted or attributed to them.

**Mixed open/proprietary compilations.** ITO World’s Great Britain data is © 2015–2026 ITO World “All rights reserved” while also containing public-sector material under OGL v2.0; its Ireland compilation is likewise © ITO while underlying Irish public-sector data comes from the National Transport Authority under CC BY 4.0. TfL’s credit combines TfL Open Data with Ordnance Survey Crown/database rights and Geomni database rights. A reuser cannot safely treat the whole compilation as open merely because one component is.

**Apparent typographic and linking problems.** The current Apple page says “Government of Ireland (CC BY 40),” which appears to omit the decimal in “4.0.” It truncates “Instituto Nacional De Pesquisas Espaci…”. The parsed hyperlink associated with Queensland Fire and Emergency Services appears to reuse the South Australian CFS target, and Apple’s VVS/Stuttgart line appears to point to a VGN destination. Those are reasons to verify the underlying official portals before relying on the acknowledgement hyperlink for legal compliance.

**Amap/China discrepancy.** Amap is absent from the pasted acknowledgement, but Apple’s current Developer Program License Agreement expressly defines the Apple Maps Service to include mapping services distributed to end users in China by **Amap Software Co., Ltd.** This means the acknowledgements page is a useful supplier ledger, not necessarily an exhaustive description of every entity participating in Apple Maps delivery.

### Dataset and attribution timeline

Dates in the notice should not be interpreted uniformly. Some are copyright years, others dataset editions, source vintages, publication editions, or periods covered by an attribution.

```mermaid
timeline
 title Notable vintages expressly preserved in Apple's 2026 acknowledgement
 2010: ESA/UCLouvain GlobCover
: DLR source period begins
 2012: Intermap credit
: Commonwealth of Australia OSDM
: Apple Maps copyright period begins
 2014: DLR source period ends
: Finland NLS Topographic Database
 2015: ITO World Great Britain credit period begins
 2017: Airbus source credit
: DMTI / Canada Post postal-code file
: Ordnance Survey / Royal Mail credited vintage
 2019: GEBCO 2019 Grid
 2020: Sensis business-listing credit
 2021: Estonian Environmental Register dated Jan 1
: South Australia fire feed sourced from Dec 3 onward
 2025: INEGI DENUE edition
 2026: TomTom and many commercial copyrights
: August JTB Timetable
: August JR Timetable
: Apple acknowledgement revised Aug 13
```

Apple expressly dates the acknowledgement **Rev. 08/13/2026**. It also says the JTB railroad schedule is based on the **August 2026 JTB Timetable** and the JR material on the **August 2026 JR Timetable**; the latter may not be reprinted, duplicated or processed without permission.

Older dates therefore require targeted interpretation rather than an assumption that Apple is displaying decade-old geography. For example, a 2017 Canada Post file is explicitly described as the vintage of the Postal Code OM source copied under DMTI’s sublicense, while South Australia’s fire data is described as having been sourced on December 3, 2021 **and daily thereafter**.

The most useful follow-up checks are consequently dataset-specific: identify the exact layer behind each generic “map data” credit; determine current geographic coverage; establish whether Apple’s listed copyright year is a source vintage or merely an annual copyright notice; verify provider mergers/name changes; inspect the exact license attached to each government/open-data portal record; resolve Apple’s apparent hyperlink/typographical errors; and compare acknowledgements by storefront or country because Apple’s supplier stack can vary geographically. Apple itself says Maps may not be available identically in every country, region or language.

## Source and license references

Apple’s **Acknowledgements** page is the authoritative source for the inventory and is current through **August 13, 2026**. It contains embedded links to most named providers and original government/dataset portals, so it is the best single jumping-off point for provider-by-provider provenance verification.

Apple’s **Maps Terms of Use** establish the end-user restrictions on copying, scraping, database creation, redistribution, model training and unauthorized caching. Apple’s **Developer Program License Agreement, Attachment 6**, is the critical source for MapKit/MapKit JS/Apple Maps Server API use and expressly restricts bulk downloads, extraction, derived databases, competing-map use and storage of Map Data.

The **OpenStreetMap Foundation copyright and license page** confirms that OSM data is licensed under the ODbL and requires attribution; the Open Data Commons legal text confirms the ODbL’s database-sharing, attribution and share-alike structure.

The **Creative Commons Attribution 4.0** official deed confirms that CC BY 4.0 permits sharing and adaptation, including commercial use, subject principally to attribution and related conditions. The **Open Data Commons Attribution License** similarly permits database sharing, modification and use subject to attribution requirements. The UK National Archives publishes the **Open Government Licence v3.0**, while Canada confirms that its Open Government Licence permits commercial and noncommercial reuse with limited exceptions.

For the key proprietary layers, **TomTom** documents its real-time Traffic Incidents product and API; **CoreLogic/Cotality** documents its nationwide parcel-boundary and property-intelligence products; and **Maxar/Vantor** documents its commercial satellite/spatial-intelligence portfolio as well as its much narrower, separately licensed disaster Open Data program.

Finally, for U.S. federal inputs, the U.S. Copyright Office and U.S. Code establish the general §105 rule that copyright protection under Title 17 is unavailable for original works of the United States Government, which explains Apple’s closing statement that it claims no protection in original U.S. Government works. That rule should not be extended to third-party material embedded in government products or to state/local-government works without checking their separate rights.

---

**Disclaimer:** This document is a licensing analysis for research and engineering guidance, not individualized legal advice.
