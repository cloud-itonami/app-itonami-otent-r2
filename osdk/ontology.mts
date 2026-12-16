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

export const objFeedSource = defineObject({
  apiName: "FeedSource",
  displayName: "Feed Source",
  pluralDisplayName: "Feed Sources",
  description: "An upstream public data feed (satellite, quake, aircraft, fire, vessel) that otent polls during each tick cycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    feedName: str(),
    feedUrl: str(),
    isActive: bool(),
    lastPolledAt: ts(),
    pollIntervalSeconds: int(),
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

export const objObservationRecord = defineObject({
  apiName: "ObservationRecord",
  displayName: "Observation Record",
  pluralDisplayName: "Observation Records",
  description: "A single geospatial observation row ingested from a feed source, pending or committed to Iceberg.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceFeedId: str(),
    observedAt: ts(),
    latitude: dbl(),
    longitude: dbl(),
    isCommitted: bool(),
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

export const objGovernorVerdict = defineObject({
  apiName: "GovernorVerdict",
  displayName: "Governor Verdict",
  pluralDisplayName: "Governor Verdicts",
  description: "An independent governance decision on whether an observation record passes or fails admission criteria.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observationId: str(),
    verdict: str(),
    rationale: str(),
    decidedAt: ts(),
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

export const objIcebergTable = defineObject({
  apiName: "IcebergTable",
  displayName: "Iceberg Table",
  pluralDisplayName: "Iceberg Tables",
  description: "An Apache Iceberg table in Cloudflare R2 Data Catalog that receives committed observation records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tableName: str(),
    catalogName: str(),
    totalRows: int(),
    lastCommitAt: ts(),
    retentionDays: int(),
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

export const objTickCycle = defineObject({
  apiName: "TickCycle",
  displayName: "Tick Cycle",
  pluralDisplayName: "Tick Cycles",
  description: "A single scheduled execution of the otent tick command, encompassing feed polling, governance, and commit phases.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    startedAt: ts(),
    completedAt: ts(),
    status: str(),
    observationsProcessed: int(),
    observationsRejected: int(),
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

export const objWatchlistEntry = defineObject({
  apiName: "WatchlistEntry",
  displayName: "Watchlist Entry",
  pluralDisplayName: "Watchlist Entrys",
  description: "A user-curated entry on the watchlist that elevates priority for specific observation records or feed sources.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetType: str(),
    targetId: str(),
    addedAt: ts(),
    priority: int(),
    isActive: bool(),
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

export const linkFeedSourceObservations = defineLink({
  apiName: "feedSourceObservations",
  one: {
    object: objFeedSource,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationRecord,
    metadata: {
      apiName: "sourceFeed",
      displayName: "sourceFeed",
      pluralDisplayName: "sourceFeed",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObservationGovernorVerdicts = defineLink({
  apiName: "observationGovernorVerdicts",
  one: {
    object: objObservationRecord,
    metadata: {
      apiName: "governorVerdicts",
      displayName: "governorVerdicts",
      pluralDisplayName: "governorVerdicts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorVerdict,
    metadata: {
      apiName: "observedRecord",
      displayName: "observedRecord",
      pluralDisplayName: "observedRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIcebergTableCommittedRecords = defineLink({
  apiName: "icebergTableCommittedRecords",
  one: {
    object: objIcebergTable,
    metadata: {
      apiName: "committedRecords",
      displayName: "committedRecords",
      pluralDisplayName: "committedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationRecord,
    metadata: {
      apiName: "targetTable",
      displayName: "targetTable",
      pluralDisplayName: "targetTable",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTickCycleProcessedObservations = defineLink({
  apiName: "tickCycleProcessedObservations",
  one: {
    object: objTickCycle,
    metadata: {
      apiName: "processedObservations",
      displayName: "processedObservations",
      pluralDisplayName: "processedObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationRecord,
    metadata: {
      apiName: "processingCycle",
      displayName: "processingCycle",
      pluralDisplayName: "processingCycle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWatchlistEntryTargets = defineLink({
  apiName: "watchlistEntryTargets",
  one: {
    object: objWatchlistEntry,
    metadata: {
      apiName: "watchedFeedSources",
      displayName: "watchedFeedSources",
      pluralDisplayName: "watchedFeedSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeedSource,
    metadata: {
      apiName: "watchingEntry",
      displayName: "watchingEntry",
      pluralDisplayName: "watchingEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "otentGeospatialIngestToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "otentGeospatialIngestGovernedRecords",
      displayName: "otentGeospatialIngestGovernedRecords",
      pluralDisplayName: "otentGeospatialIngestGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeedSource,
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
  apiName: "otentGeospatialIngestToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "otentGeospatialIngestDomainItems",
      displayName: "otentGeospatialIngestDomainItems",
      pluralDisplayName: "otentGeospatialIngestDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeedSource,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateFeedSource = defineCreateObjectAction({
  objectType: objFeedSource,
  apiName: "activate-feed-source",
  displayName: "Activate Feed Source",
  description: "Enables polling for a feed source, setting isActive to true and scheduling the next poll interval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    feedName: reqStr(),
    feedUrl: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateFeedSource = defineCreateObjectAction({
  objectType: objFeedSource,
  apiName: "deactivate-feed-source",
  displayName: "Deactivate Feed Source",
  description: "Disables polling for a feed source, setting isActive to false and halting further ingestion from this source.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    feedName: reqStr(),
    feedUrl: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitObservationToIceberg = defineCreateObjectAction({
  objectType: objObservationRecord,
  apiName: "commit-observation-to-iceberg",
  displayName: "Commit Observation to Iceberg",
  description: "Appends a governor-approved observation record to the designated Iceberg table, updating isCommitted and table row count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceFeedId: reqStr(),
    observedAt: reqTs(),
    latitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectObservationByGovernor = defineCreateObjectAction({
  objectType: objObservationRecord,
  apiName: "reject-observation-by-governor",
  displayName: "Reject Observation by Governor",
  description: "Marks an observation record as rejected by creating a GovernorVerdict with verdict REJECT and preventing Iceberg commit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceFeedId: reqStr(),
    observedAt: reqTs(),
    latitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyIcebergRetention = defineCreateObjectAction({
  objectType: objIcebergTable,
  apiName: "apply-iceberg-retention",
  displayName: "Apply Iceberg Retention",
  description: "Triggers the retention policy for an Iceberg table, pruning snapshots older than the configured retentionDays.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tableName: reqStr(),
    catalogName: reqStr(),
    totalRows: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAddWatchlistEntry = defineCreateObjectAction({
  objectType: objWatchlistEntry,
  apiName: "add-watchlist-entry",
  displayName: "Add Watchlist Entry",
  description: "Creates a new watchlist entry to elevate processing priority for a specified feed source or observation record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetType: reqStr(),
    targetId: reqStr(),
    addedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
