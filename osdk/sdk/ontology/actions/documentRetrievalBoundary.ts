import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace documentRetrievalBoundary {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boundaryType: {
      displayName: 'BoundaryType';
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
    countryViewThreshold: {
      displayName: 'CountryViewThreshold';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentedAt: {
      displayName: 'DocumentedAt';
      multiplicity: false;
      nullable: true;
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
    sourceReference: {
      displayName: 'SourceReference';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    temporalFloor: {
      displayName: 'TemporalFloor';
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
   * Create or update a documented retrieval boundary constraint, specifying temporal floor or country view threshold with upstream source citation.
   */
  export interface Params {
    readonly boundaryType: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly countryViewThreshold: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceReference?: ActionParam.PrimitiveType<'string'> | null;

    readonly temporalFloor: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a documented retrieval boundary constraint, specifying temporal floor or country view threshold with upstream source citation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: documentRetrievalBoundary.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<documentRetrievalBoundary.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a documented retrieval boundary constraint, specifying temporal floor or country view threshold with upstream source citation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} boundaryType
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"integer">} countryViewThreshold
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [documentedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [sourceReference]
 * @param {ActionParam.PrimitiveType<"string">} temporalFloor
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface documentRetrievalBoundary extends ActionDefinition<documentRetrievalBoundary.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'documentRetrievalBoundary';
    description: 'Create or update a documented retrieval boundary constraint, specifying temporal floor or country view threshold with upstream source citation.';
    displayName: 'Document Retrieval Boundary';
    modifiedEntities: {
      RetrievalBoundary: {
        created: true;
        modified: false;
      };
    };
    parameters: documentRetrievalBoundary.ParamsDefinition;
    rid: 'ri.action.document-retrieval-boundary';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'document-retrieval-boundary';

    signatures: documentRetrievalBoundary.Signatures;
  };
  apiName: 'documentRetrievalBoundary';
  type: 'action';
  unsanitizedApiName: 'document-retrieval-boundary';
  osdkMetadata: typeof $osdkMetadata;
}

export const documentRetrievalBoundary: documentRetrievalBoundary = {
  apiName: 'documentRetrievalBoundary',
  type: 'action',
  unsanitizedApiName: 'document-retrieval-boundary',
  osdkMetadata: $osdkMetadata,
};
