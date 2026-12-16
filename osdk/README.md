<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-otent-r2 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-otent-r2-v1`
- **Display Name**: Otent Geospatial Observation Ingest
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `otentGeospatialIngestToRepositoryAnchor` -> `gov.RepositoryAnchor`, `otentGeospatialIngestToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FeedSource` (PK: `entityId`) — An upstream public data feed (satellite, quake, aircraft, fire, vessel) that otent polls during each tick cycle.
- `ObservationRecord` (PK: `entityId`) — A single geospatial observation row ingested from a feed source, pending or committed to Iceberg.
- `GovernorVerdict` (PK: `entityId`) — An independent governance decision on whether an observation record passes or fails admission criteria.
- `IcebergTable` (PK: `entityId`) — An Apache Iceberg table in Cloudflare R2 Data Catalog that receives committed observation records.
- `TickCycle` (PK: `entityId`) — A single scheduled execution of the otent tick command, encompassing feed polling, governance, and commit phases.
- `WatchlistEntry` (PK: `entityId`) — A user-curated entry on the watchlist that elevates priority for specific observation records or feed sources.
