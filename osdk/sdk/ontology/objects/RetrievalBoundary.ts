import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SourceEndpoint } from './SourceEndpoint.js';
import type { CountryPageviewObservation } from './CountryPageviewObservation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RetrievalBoundary {
  export type PropertyKeys =
    | 'affectedCountryCodes'
    | 'boundaryDescription'
    | 'boundaryType'
    | 'createdAt'
    | 'earliestDate'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isHardLimit'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly affectingBoundaries: CountryPageviewObservation.ObjectSet;
    readonly constrainingBoundaries: SourceEndpoint.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AffectedCountryCodes'
     */
    readonly affectedCountryCodes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BoundaryDescription'
     */
    readonly boundaryDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BoundaryType'
     */
    readonly boundaryType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EarliestDate'
     */
    readonly earliestDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsHardLimit'
     */
    readonly isHardLimit: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RetrievalBoundary, RetrievalBoundary.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RetrievalBoundary.Props = keyof RetrievalBoundary.Props,
  > = $Osdk.Instance<RetrievalBoundary, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RetrievalBoundary.Props = keyof RetrievalBoundary.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RetrievalBoundary extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RetrievalBoundary';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RetrievalBoundary.ObjectSet;
    props: RetrievalBoundary.Props;
    linksType: RetrievalBoundary.Links;
    strictProps: RetrievalBoundary.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RetrievalBoundary';
    description: 'A documented constraint on what data can be re-fetched from the upstream Wikimedia Analytics API, covering temporal and country-level limits.';
    displayName: 'Retrieval Boundary';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      affectingBoundaries: $ObjectMetadata.Link<CountryPageviewObservation, true>;
      constrainingBoundaries: $ObjectMetadata.Link<SourceEndpoint, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AffectedCountryCodes'
       */
      affectedCountryCodes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BoundaryDescription'
       */
      boundaryDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BoundaryType'
       */
      boundaryType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EarliestDate'
       */
      earliestDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsHardLimit'
       */
      isHardLimit: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RetrievalBoundary';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RetrievalBoundary = {
  type: 'object',
  apiName: 'RetrievalBoundary',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RetrievalBoundary',
  },
} satisfies RetrievalBoundary & { internalDoNotUseMetadata: { rid: string } } as RetrievalBoundary;
