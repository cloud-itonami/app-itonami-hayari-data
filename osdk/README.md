<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hayari-data — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hayari-data-v1`
- **Display Name**: Hayari Data Persistence Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hayariDataPersistenceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hayariDataPersistenceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CatalogEntry` (PK: `entityId`) — A tracked entry in catalog.edn representing a known datoms file or logical dataset within the hayari-data persistence layer.
- `RawDatomsFile` (PK: `entityId`) — A single dated .datoms.edn file containing raw Wikimedia pageview observations for a given day, persisted via git-annex.
- `SourceEndpoint` (PK: `entityId`) — A Wikimedia Analytics API endpoint used for pageview data retrieval, tracked for stability and availability.
- `RetrievalBoundary` (PK: `entityId`) — A documented constraint on what data can be re-retrieved from upstream sources, covering both temporal and country-level dimensions.
- `ManifestRecord` (PK: `entityId`) — An entry in manifest.edn tracking the synchronization state and metadata of a datoms file within the DataLad dataset.
- `CountryPageviewObservation` (PK: `entityId`) — A single observed pageview count for a country on a given date, captured from Wikimedia Analytics and persisted as raw datoms.
