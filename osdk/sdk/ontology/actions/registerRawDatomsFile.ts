import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerRawDatomsFile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annexBackend: {
      displayName: 'AnnexBackend';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    byteSize: {
      displayName: 'ByteSize';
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
    filePath: {
      displayName: 'FilePath';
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
    isAvailable: {
      displayName: 'IsAvailable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observationDate: {
      displayName: 'ObservationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Register a new daily datoms file into the ontology, recording its observation date, path, and git-annex metadata.
   */
  export interface Params {
    readonly annexBackend?: ActionParam.PrimitiveType<'string'> | null;

    readonly byteSize: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filePath: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAvailable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new daily datoms file into the ontology, recording its observation date, path, and git-annex metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerRawDatomsFile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerRawDatomsFile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new daily datoms file into the ontology, recording its observation date, path, and git-annex metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [annexBackend]
 * @param {ActionParam.PrimitiveType<"integer">} byteSize
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} filePath
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAvailable]
 * @param {ActionParam.PrimitiveType<"timestamp">} observationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerRawDatomsFile extends ActionDefinition<registerRawDatomsFile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerRawDatomsFile';
    description: 'Register a new daily datoms file into the ontology, recording its observation date, path, and git-annex metadata.';
    displayName: 'Register Raw Datoms File';
    modifiedEntities: {
      RawDatomsFile: {
        created: true;
        modified: false;
      };
    };
    parameters: registerRawDatomsFile.ParamsDefinition;
    rid: 'ri.action.register-raw-datoms-file';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-raw-datoms-file';

    signatures: registerRawDatomsFile.Signatures;
  };
  apiName: 'registerRawDatomsFile';
  type: 'action';
  unsanitizedApiName: 'register-raw-datoms-file';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerRawDatomsFile: registerRawDatomsFile = {
  apiName: 'registerRawDatomsFile',
  type: 'action',
  unsanitizedApiName: 'register-raw-datoms-file',
  osdkMetadata: $osdkMetadata,
};
