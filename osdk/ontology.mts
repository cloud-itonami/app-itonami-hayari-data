import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCatalogEntry = defineObject({
  apiName: "CatalogEntry",
  displayName: "Catalog Entry",
  pluralDisplayName: "Catalog Entrys",
  description: "A tracked entry in catalog.edn representing a known datoms file or logical dataset within the hayari-data persistence layer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    catalogPath: str(),
    entryType: str(),
    syncStatus: str(),
    lastSyncedAt: ts(),
    byteSize: int(),
    isAvailable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRawDatomsFile = defineObject({
  apiName: "RawDatomsFile",
  displayName: "Raw Datoms File",
  pluralDisplayName: "Raw Datoms Files",
  description: "A single dated .datoms.edn file containing raw Wikimedia pageview observations for a given day, persisted via git-annex.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observationDate: str(),
    annexKey: str(),
    sha256Digest: str(),
    byteSize: int(),
    capturedAt: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceEndpoint = defineObject({
  apiName: "SourceEndpoint",
  displayName: "Source Endpoint",
  pluralDisplayName: "Source Endpoints",
  description: "A Wikimedia Analytics API endpoint used for pageview data retrieval, tracked for stability and availability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointUrl: str(),
    apiVersion: str(),
    stabilityPolicyUrl: str(),
    lastVerifiedAt: ts(),
    isReachable: bool(),
    retentionGuarantee: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRetrievalBoundary = defineObject({
  apiName: "RetrievalBoundary",
  displayName: "Retrieval Boundary",
  pluralDisplayName: "Retrieval Boundarys",
  description: "A documented constraint on what data can be re-retrieved from upstream sources, covering both temporal and country-level dimensions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boundaryType: str(),
    temporalFloor: str(),
    countryViewThreshold: int(),
    documentedAt: ts(),
    sourceReference: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objManifestRecord = defineObject({
  apiName: "ManifestRecord",
  displayName: "Manifest Record",
  pluralDisplayName: "Manifest Records",
  description: "An entry in manifest.edn tracking the synchronization state and metadata of a datoms file within the DataLad dataset.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestPath: str(),
    syncMode: str(),
    remoteBackend: str(),
    lastSyncedAt: ts(),
    syncStatus: str(),
    isSyncComplete: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCountryPageviewObservation = defineObject({
  apiName: "CountryPageviewObservation",
  displayName: "Country Pageview Observation",
  pluralDisplayName: "Country Pageview Observations",
  description: "A single observed pageview count for a country on a given date, captured from Wikimedia Analytics and persisted as raw datoms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    countryCode: str(),
    observationDate: str(),
    pageviewCount: int(),
    isBelowThreshold: bool(),
    capturedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCatalogEntryContainsRawDatomsFile = defineLink({
  apiName: "catalogEntryContainsRawDatomsFile",
  one: {
    object: objCatalogEntry,
    metadata: {
      apiName: "rawDatomsFiles",
      displayName: "rawDatomsFiles",
      pluralDisplayName: "rawDatomsFiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRawDatomsFile,
    metadata: {
      apiName: "catalogEntry",
      displayName: "catalogEntry",
      pluralDisplayName: "catalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRawDatomsFileObservedFromSourceEndpoint = defineLink({
  apiName: "rawDatomsFileObservedFromSourceEndpoint",
  one: {
    object: objRawDatomsFile,
    metadata: {
      apiName: "sourceEndpoints",
      displayName: "sourceEndpoints",
      pluralDisplayName: "sourceEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceEndpoint,
    metadata: {
      apiName: "rawDatomsFile",
      displayName: "rawDatomsFile",
      pluralDisplayName: "rawDatomsFile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceEndpointConstrainedByRetrievalBoundary = defineLink({
  apiName: "sourceEndpointConstrainedByRetrievalBoundary",
  one: {
    object: objSourceEndpoint,
    metadata: {
      apiName: "retrievalBoundaries",
      displayName: "retrievalBoundaries",
      pluralDisplayName: "retrievalBoundaries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRetrievalBoundary,
    metadata: {
      apiName: "sourceEndpoint",
      displayName: "sourceEndpoint",
      pluralDisplayName: "sourceEndpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkManifestRecordTracksCatalogEntry = defineLink({
  apiName: "manifestRecordTracksCatalogEntry",
  one: {
    object: objManifestRecord,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogEntry,
    metadata: {
      apiName: "manifestRecord",
      displayName: "manifestRecord",
      pluralDisplayName: "manifestRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRawDatomsFileContainsObservations = defineLink({
  apiName: "rawDatomsFileContainsObservations",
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
      apiName: "rawDatomsFile",
      displayName: "rawDatomsFile",
      pluralDisplayName: "rawDatomsFile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "hayariDataPersistenceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "hayariDataPersistenceGovernedRecords",
      displayName: "hayariDataPersistenceGovernedRecords",
      pluralDisplayName: "hayariDataPersistenceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogEntry,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "hayariDataPersistenceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "hayariDataPersistenceDomainItems",
      displayName: "hayariDataPersistenceDomainItems",
      pluralDisplayName: "hayariDataPersistenceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCatalogEntry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterRawDatomsFile = defineCreateObjectAction({
  objectType: objRawDatomsFile,
  apiName: "register-raw-datoms-file",
  displayName: "Register Raw Datoms File",
  description: "Register a newly captured .datoms.edn file into the ontology, computing its SHA-256 digest and linking it to the appropriate catalog entry and source endpoint.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observationDate: reqStr(),
    annexKey: reqStr(),
    sha256Digest: reqStr(),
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
  description: "Perform a connectivity and schema check against the Wikimedia Analytics API endpoint, updating reachability status and last verification timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    endpointUrl: reqStr(),
    apiVersion: reqStr(),
    stabilityPolicyUrl: reqStr(),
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
  description: "Record the outcome of a git-annex sync operation against the remote backend, updating sync status, completion flag, and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestPath: reqStr(),
    syncMode: reqStr(),
    remoteBackend: reqStr(),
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
  description: "Create or update a country-level pageview observation, flagging whether the country fell below the API's 100-views-per-period threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    countryCode: reqStr(),
    observationDate: reqStr(),
    pageviewCount: reqInt(),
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
  description: "Create or update a documented retrieval boundary constraint, specifying temporal floor or country view threshold with upstream source citation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    boundaryType: reqStr(),
    temporalFloor: reqStr(),
    countryViewThreshold: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
