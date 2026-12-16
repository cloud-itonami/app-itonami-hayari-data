export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hayari-data" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hayari-data-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hayaridatapersistence" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHayariData" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hayari Data Persistence Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the DataLad-backed persistence layer of Wikimedia per-country pageview observations, governing raw datoms ingestion, catalog tracking, source endpoint verification, and retrieval boundary" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "hayariDataPersistenceToRepositoryAnchor",
    "fromObject": "CatalogEntry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "hayariDataPersistenceToCanonicalParent",
    "fromObject": "CatalogEntry",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/hayari-data-persistence-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CatalogEntry": "entityId",
  "RawDatomsFile": "entityId",
  "SourceEndpoint": "entityId",
  "RetrievalBoundary": "entityId",
  "ManifestRecord": "entityId",
  "CountryPageviewObservation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-raw-datoms-file": {
    "objectType": "RawDatomsFile",
    "primaryKey": "entityId"
  },
  "verify-source-endpoint": {
    "objectType": "SourceEndpoint",
    "primaryKey": "entityId"
  },
  "update-manifest-sync-status": {
    "objectType": "ManifestRecord",
    "primaryKey": "entityId"
  },
  "record-country-observation": {
    "objectType": "CountryPageviewObservation",
    "primaryKey": "entityId"
  },
  "document-retrieval-boundary": {
    "objectType": "RetrievalBoundary",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
