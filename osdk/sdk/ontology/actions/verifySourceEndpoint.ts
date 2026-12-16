import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifySourceEndpoint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    apiVersion: {
      displayName: 'ApiVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    endpointUrl: {
      displayName: 'EndpointUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isReachable: {
      displayName: 'IsReachable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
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
    retentionGuarantee: {
      displayName: 'RetentionGuarantee';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    stabilityPolicyUrl: {
      displayName: 'StabilityPolicyUrl';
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
   * Perform a connectivity and schema check against the Wikimedia Analytics API endpoint, updating reachability status and last verification timestamp.
   */
  export interface Params {
    readonly apiVersion: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointUrl: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReachable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly retentionGuarantee?: ActionParam.PrimitiveType<'string'> | null;

    readonly stabilityPolicyUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Perform a connectivity and schema check against the Wikimedia Analytics API endpoint, updating reachability status and last verification timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifySourceEndpoint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifySourceEndpoint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Perform a connectivity and schema check against the Wikimedia Analytics API endpoint, updating reachability status and last verification timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} apiVersion
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} endpointUrl
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReachable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [retentionGuarantee]
 * @param {ActionParam.PrimitiveType<"string">} stabilityPolicyUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifySourceEndpoint extends ActionDefinition<verifySourceEndpoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifySourceEndpoint';
    description: 'Perform a connectivity and schema check against the Wikimedia Analytics API endpoint, updating reachability status and last verification timestamp.';
    displayName: 'Verify Source Endpoint';
    modifiedEntities: {
      SourceEndpoint: {
        created: true;
        modified: false;
      };
    };
    parameters: verifySourceEndpoint.ParamsDefinition;
    rid: 'ri.action.verify-source-endpoint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-source-endpoint';

    signatures: verifySourceEndpoint.Signatures;
  };
  apiName: 'verifySourceEndpoint';
  type: 'action';
  unsanitizedApiName: 'verify-source-endpoint';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifySourceEndpoint: verifySourceEndpoint = {
  apiName: 'verifySourceEndpoint',
  type: 'action',
  unsanitizedApiName: 'verify-source-endpoint',
  osdkMetadata: $osdkMetadata,
};
