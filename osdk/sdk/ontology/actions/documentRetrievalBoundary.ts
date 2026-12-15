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
    affectedCountryCodes: {
      displayName: 'AffectedCountryCodes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    boundaryDescription: {
      displayName: 'BoundaryDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    boundaryType: {
      displayName: 'BoundaryType';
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
    earliestDate: {
      displayName: 'EarliestDate';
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
    isHardLimit: {
      displayName: 'IsHardLimit';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Document a newly discovered constraint on data retrievability from the upstream source.
   */
  export interface Params {
    readonly affectedCountryCodes?: ActionParam.PrimitiveType<'string'> | null;

    readonly boundaryDescription: ActionParam.PrimitiveType<'string'>;

    readonly boundaryType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly earliestDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHardLimit?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Document a newly discovered constraint on data retrievability from the upstream source.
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
 * Document a newly discovered constraint on data retrievability from the upstream source.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [affectedCountryCodes]
 * @param {ActionParam.PrimitiveType<"string">} boundaryDescription
 * @param {ActionParam.PrimitiveType<"string">} boundaryType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} earliestDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHardLimit]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface documentRetrievalBoundary extends ActionDefinition<documentRetrievalBoundary.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'documentRetrievalBoundary';
    description: 'Document a newly discovered constraint on data retrievability from the upstream source.';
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
