import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-hayari-data under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRawDatomsFile = defineObject({
  apiName: "RawDatomsFile",
  displayName: "Raw Datoms File",
  pluralDisplayName: "Raw Datoms Files",
  description: "A single daily datoms EDN file stored in the DataLad dataset, representing one day of observed Wikimedia pageview data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observationDate: ts(),
    filePath: str(),
    byteSize: int(),
    annexBackend: str(),
    isAvailable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCountryPageviewObservation = defineObject({
  apiName: "CountryPageviewObservation",
  displayName: "Country Pageview Observation",
  pluralDisplayName: "Country Pageview Observations",
  description: "A single observed pageview record for a specific country on a specific date, as captured from the Wikimedia Analytics API.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    countryCode: str(),
    pageviews: int(),
    observationDate: ts(),
    isBelowThreshold: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRetrievalBoundary = defineObject({
  apiName: "RetrievalBoundary",
  displayName: "Retrieval Boundary",
  pluralDisplayName: "Retrieval Boundarys",
  description: "A documented constraint on what data can be re-fetched from the upstream Wikimedia Analytics API, covering temporal and country-level limits.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boundaryType: str(),
    boundaryDescription: str(),
    earliestDate: ts(),
    affectedCountryCodes: str(),
    isHardLimit: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCatalogEntry = defineObject({
  apiName: "CatalogEntry",
  displayName: "Catalog Entry",
  pluralDisplayName: "Catalog Entrys",
  description: "A metadata record in catalog.edn describing a dataset artifact, its provenance, and its role in the persistence layer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryName: str(),
    entryType: str(),
    sourceEndpoint: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objManifestRecord = defineObject({
  apiName: "ManifestRecord",
  displayName: "Manifest Record",
  pluralDisplayName: "Manifest Records",
  description: "A record in manifest.edn tracking the git-annex state of a file, including its key, backend, and sync status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    annexKey: str(),
    backendId: str(),
    syncStatus: str(),
    lastSynced: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceEndpoint = defineObject({
  apiName: "SourceEndpoint",
  displayName: "Source Endpoint",
  pluralDisplayName: "Source Endpoints",
  description: "An upstream data source endpoint (Wikimedia Analytics API) from which observations are retrieved, with its stability policy and known limitations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointUrl: str(),
    stabilityPolicy: str(),
    retentionGuarantee: bool(),
    lastVerified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsObservation = defineLink({
  apiName: "containsObservation",
  one: {
    object: objRawDatomsFile,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCountryPageviewObservation,
    metadata: {
      apiName: "containingFile",
      displayName: "containingFile",
      pluralDisplayName: "containingFile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConstrainsRetrieval = defineLink({
  apiName: "constrainsRetrieval",
  one: {
    object: objRetrievalBoundary,
    metadata: {
      apiName: "constrainingBoundaries",
      displayName: "constrainingBoundaries",
      pluralDisplayName: "constrainingBoundaries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceEndpoint,
    metadata: {
      apiName: "constrainedEndpoint",
      displayName: "constrainedEndpoint",
      pluralDisplayName: "constrainedEndpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTracksFileState = defineLink({
  apiName: "tracksFileState",
  one: {
    object: objManifestRecord,
    metadata: {
      apiName: "manifestRecords",
      displayName: "manifestRecords",
      pluralDisplayName: "manifestRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRawDatomsFile,
    metadata: {
      apiName: "trackedFile",
      displayName: "trackedFile",
      pluralDisplayName: "trackedFile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogsEndpoint = defineLink({
  apiName: "catalogsEndpoint",
  one: {
    object: objCatalogEntry,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceEndpoint,
    metadata: {
      apiName: "catalogedEndpoint",
      displayName: "catalogedEndpoint",
      pluralDisplayName: "catalogedEndpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAffectsObservation = defineLink({
  apiName: "affectsObservation",
  one: {
    object: objRetrievalBoundary,
    metadata: {
      apiName: "affectingBoundaries",
      displayName: "affectingBoundaries",
      pluralDisplayName: "affectingBoundaries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCountryPageviewObservation,
    metadata: {
      apiName: "affectedObservation",
      displayName: "affectedObservation",
      pluralDisplayName: "affectedObservation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterRawDatomsFile = defineCreateObjectAction({
  objectType: objRawDatomsFile,
  apiName: "register-raw-datoms-file",
  displayName: "Register Raw Datoms File",
  description: "Register a new daily datoms file into the ontology, recording its observation date, path, and git-annex metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observationDate: reqTs(),
    filePath: reqStr(),
    byteSize: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCountryObservation = defineCreateObjectAction({
  objectType: objCountryPageviewObservation,
  apiName: "record-country-observation",
  displayName: "Record Country Observation",
  description: "Record a single country-level pageview observation extracted from a raw datoms file.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    countryCode: reqStr(),
    pageviews: reqInt(),
    observationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDocumentRetrievalBoundary = defineCreateObjectAction({
  objectType: objRetrievalBoundary,
  apiName: "document-retrieval-boundary",
  displayName: "Document Retrieval Boundary",
  description: "Document a newly discovered constraint on data retrievability from the upstream source.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    boundaryType: reqStr(),
    boundaryDescription: reqStr(),
    earliestDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateManifestSyncStatus = defineCreateObjectAction({
  objectType: objManifestRecord,
  apiName: "update-manifest-sync-status",
  displayName: "Update Manifest Sync Status",
  description: "Update the sync status of a manifest record after a git-annex sync operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    annexKey: reqStr(),
    backendId: reqStr(),
    syncStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySourceEndpoint = defineCreateObjectAction({
  objectType: objSourceEndpoint,
  apiName: "verify-source-endpoint",
  displayName: "Verify Source Endpoint",
  description: "Mark a source endpoint as verified as reachable and update the last verification timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    endpointUrl: reqStr(),
    stabilityPolicy: reqStr(),
    retentionGuarantee: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
