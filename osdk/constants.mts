export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hayari-data" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hayari-data-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hayariobserveddata" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHayariData" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hayari Observed Data Layer" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the persistent observation layer of Wikimedia per-country pageview data captured by the hayari pipeline, tracking raw datoms, retrieval boundaries, and catalog metadata." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hayari-observed-data-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RawDatomsFile": "entityId",
  "CountryPageviewObservation": "entityId",
  "RetrievalBoundary": "entityId",
  "CatalogEntry": "entityId",
  "ManifestRecord": "entityId",
  "SourceEndpoint": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-raw-datoms-file": {
    "objectType": "RawDatomsFile",
    "primaryKey": "entityId"
  },
  "record-country-observation": {
    "objectType": "CountryPageviewObservation",
    "primaryKey": "entityId"
  },
  "document-retrieval-boundary": {
    "objectType": "RetrievalBoundary",
    "primaryKey": "entityId"
  },
  "update-manifest-sync-status": {
    "objectType": "ManifestRecord",
    "primaryKey": "entityId"
  },
  "verify-source-endpoint": {
    "objectType": "SourceEndpoint",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
