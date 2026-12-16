import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace applyIcebergRetention {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    catalogName: {
      displayName: 'CatalogName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastCommitAt: {
      displayName: 'LastCommitAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    retentionDays: {
      displayName: 'RetentionDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    tableName: {
      displayName: 'TableName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalRows: {
      displayName: 'TotalRows';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Triggers the retention policy for an Iceberg table, pruning snapshots older than the configured retentionDays.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly catalogName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastCommitAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly retentionDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly tableName: ActionParam.PrimitiveType<'string'>;

    readonly totalRows: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers the retention policy for an Iceberg table, pruning snapshots older than the configured retentionDays.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: applyIcebergRetention.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<applyIcebergRetention.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers the retention policy for an Iceberg table, pruning snapshots older than the configured retentionDays.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} catalogName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCommitAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [retentionDays]
 * @param {ActionParam.PrimitiveType<"string">} tableName
 * @param {ActionParam.PrimitiveType<"integer">} totalRows
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface applyIcebergRetention extends ActionDefinition<applyIcebergRetention.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'applyIcebergRetention';
    description: 'Triggers the retention policy for an Iceberg table, pruning snapshots older than the configured retentionDays.';
    displayName: 'Apply Iceberg Retention';
    modifiedEntities: {
      IcebergTable: {
        created: true;
        modified: false;
      };
    };
    parameters: applyIcebergRetention.ParamsDefinition;
    rid: 'ri.action.apply-iceberg-retention';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'apply-iceberg-retention';

    signatures: applyIcebergRetention.Signatures;
  };
  apiName: 'applyIcebergRetention';
  type: 'action';
  unsanitizedApiName: 'apply-iceberg-retention';
  osdkMetadata: typeof $osdkMetadata;
}

export const applyIcebergRetention: applyIcebergRetention = {
  apiName: 'applyIcebergRetention',
  type: 'action',
  unsanitizedApiName: 'apply-iceberg-retention',
  osdkMetadata: $osdkMetadata,
};
