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
  description: "Common governed interface for cloud-itonami/app-itonami-otent-r2 under ADR-2608130100 and ADR-0093.",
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

export const objObservationRecord = defineObject({
  apiName: "ObservationRecord",
  displayName: "Observation Record",
  pluralDisplayName: "Observation Records",
  description: "A single governed observation row that survived governor validation and was appended to an Iceberg table.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    feedSource: str(),
    observedAt: ts(),
    governorVerdict: str(),
    contentAddress: str(),
    isCommitted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFeedSource = defineObject({
  apiName: "FeedSource",
  displayName: "Feed Source",
  pluralDisplayName: "Feed Sources",
  description: "An open data feed polled by the otent tick actor, such as Kartaview, Mapillary, Panoramax, or Natural Earth.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    feedName: str(),
    endpointUrl: str(),
    pollIntervalSeconds: int(),
    isActive: bool(),
    lastPolledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorVerdict = defineObject({
  apiName: "GovernorVerdict",
  displayName: "Governor Verdict",
  pluralDisplayName: "Governor Verdicts",
  description: "The independent governance check applied to each observation row before commit; the governor decides whether a row survives or is rejected.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observationEntityId: str(),
    verdictCode: str(),
    reasonCode: str(),
    decidedAt: ts(),
    isSanctioned: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIcebergTable = defineObject({
  apiName: "IcebergTable",
  displayName: "Iceberg Table",
  pluralDisplayName: "Iceberg Tables",
  description: "An Apache Iceberg table in Cloudflare R2 Data Catalog that receives committed observation rows from the otent actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tableName: str(),
    catalogEndpoint: str(),
    rowCommitCount: int(),
    retentionDays: int(),
    lastCommitAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTickCycle = defineObject({
  apiName: "TickCycle",
  displayName: "Tick Cycle",
  pluralDisplayName: "Tick Cycles",
  description: "A single execution of the otent tick actor that polls feeds, governs rows, and commits surviving observations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    startedAt: ts(),
    completedAt: ts(),
    feedsPolled: int(),
    rowsCommitted: int(),
    isDryRun: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWatchlistEntry = defineObject({
  apiName: "WatchlistEntry",
  displayName: "Watchlist Entry",
  pluralDisplayName: "Watchlist Entrys",
  description: "A monitored entity or region tracked by the otent governor for sanctions, coverage gaps, or priority observation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    watchType: str(),
    geoBoundingBox: str(),
    priorityLevel: int(),
    isActive: bool(),
    addedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFeedSourceProducesObservations = defineLink({
  apiName: "feedSourceProducesObservations",
  one: {
    object: objFeedSource,
    metadata: {
      apiName: "producedObservations",
      displayName: "producedObservations",
      pluralDisplayName: "producedObservations",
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

export const linkObservationGovernedByVerdict = defineLink({
  apiName: "observationGovernedByVerdict",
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
      apiName: "governedObservation",
      displayName: "governedObservation",
      pluralDisplayName: "governedObservation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObservationCommittedToTable = defineLink({
  apiName: "observationCommittedToTable",
  one: {
    object: objObservationRecord,
    metadata: {
      apiName: "committedObservations",
      displayName: "committedObservations",
      pluralDisplayName: "committedObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIcebergTable,
    metadata: {
      apiName: "targetTable",
      displayName: "targetTable",
      pluralDisplayName: "targetTable",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTickCycleExecutedFeeds = defineLink({
  apiName: "tickCycleExecutedFeeds",
  one: {
    object: objTickCycle,
    metadata: {
      apiName: "polledFeeds",
      displayName: "polledFeeds",
      pluralDisplayName: "polledFeeds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeedSource,
    metadata: {
      apiName: "executingCycle",
      displayName: "executingCycle",
      pluralDisplayName: "executingCycle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWatchlistEntryMonitorsObservations = defineLink({
  apiName: "watchlistEntryMonitorsObservations",
  one: {
    object: objWatchlistEntry,
    metadata: {
      apiName: "monitoredObservations",
      displayName: "monitoredObservations",
      pluralDisplayName: "monitoredObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObservationRecord,
    metadata: {
      apiName: "watchedEntry",
      displayName: "watchedEntry",
      pluralDisplayName: "watchedEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCommitObservationToIceberg = defineCreateObjectAction({
  objectType: objObservationRecord,
  apiName: "commit-observation-to-iceberg",
  displayName: "Commit Observation to Iceberg",
  description: "Marks a governed observation record as committed and appends it to the target Iceberg table in R2 Data Catalog.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    feedSource: reqStr(),
    observedAt: reqTs(),
    governorVerdict: reqStr(),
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
  description: "Flags an observation record as rejected by the governor, preventing it from being committed to Iceberg.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    feedSource: reqStr(),
    observedAt: reqTs(),
    governorVerdict: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateFeedSource = defineCreateObjectAction({
  objectType: objFeedSource,
  apiName: "activate-feed-source",
  displayName: "Activate Feed Source",
  description: "Enables a feed source for polling during the next tick cycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    feedName: reqStr(),
    endpointUrl: reqStr(),
    pollIntervalSeconds: reqInt(),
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
  description: "Disables a feed source so it is skipped during subsequent tick cycles.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    feedName: reqStr(),
    endpointUrl: reqStr(),
    pollIntervalSeconds: reqInt(),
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
  description: "Creates a new watchlist entry to monitor a geographic region or entity for coverage gaps or sanctions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    watchType: reqStr(),
    geoBoundingBox: reqStr(),
    priorityLevel: reqInt(),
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
  description: "Triggers the retention policy for an Iceberg table, removing rows past the configured retention window.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tableName: reqStr(),
    catalogEndpoint: reqStr(),
    rowCommitCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
