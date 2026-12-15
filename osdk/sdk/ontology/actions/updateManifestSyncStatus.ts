import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateManifestSyncStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annexKey: {
      displayName: 'AnnexKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    backendId: {
      displayName: 'BackendId';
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
    lastSynced: {
      displayName: 'LastSynced';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    syncStatus: {
      displayName: 'SyncStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Update the sync status of a manifest record after a git-annex sync operation.
   */
  export interface Params {
    readonly annexKey: ActionParam.PrimitiveType<'string'>;

    readonly backendId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastSynced?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly syncStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the sync status of a manifest record after a git-annex sync operation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateManifestSyncStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateManifestSyncStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the sync status of a manifest record after a git-annex sync operation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} annexKey
 * @param {ActionParam.PrimitiveType<"string">} backendId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSynced]
 * @param {ActionParam.PrimitiveType<"string">} syncStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateManifestSyncStatus extends ActionDefinition<updateManifestSyncStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateManifestSyncStatus';
    description: 'Update the sync status of a manifest record after a git-annex sync operation.';
    displayName: 'Update Manifest Sync Status';
    modifiedEntities: {
      ManifestRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: updateManifestSyncStatus.ParamsDefinition;
    rid: 'ri.action.update-manifest-sync-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-manifest-sync-status';

    signatures: updateManifestSyncStatus.Signatures;
  };
  apiName: 'updateManifestSyncStatus';
  type: 'action';
  unsanitizedApiName: 'update-manifest-sync-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateManifestSyncStatus: updateManifestSyncStatus = {
  apiName: 'updateManifestSyncStatus',
  type: 'action',
  unsanitizedApiName: 'update-manifest-sync-status',
  osdkMetadata: $osdkMetadata,
};
