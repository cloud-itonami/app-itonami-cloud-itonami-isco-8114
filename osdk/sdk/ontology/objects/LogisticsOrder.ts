import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PlantSchedule } from './PlantSchedule.js';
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

export namespace LogisticsOrder {
  export type PropertyKeys =
    | 'createdAt'
    | 'dispatchDate'
    | 'egressPermitted'
    | 'executionMode'
    | 'fulfilled'
    | 'governanceStatus'
    | 'materialType'
    | 'orderId'
    | 'quantityTonnes'
    | 'scheduleId'
    | 'transportMode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly drivingSchedule: $SingleLinkAccessor<PlantSchedule>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DispatchDate'
     */
    readonly dispatchDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Fulfilled'
     */
    readonly fulfilled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaterialType'
     */
    readonly materialType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderId'
     */
    readonly orderId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'QuantityTonnes'
     */
    readonly quantityTonnes: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduleId'
     */
    readonly scheduleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransportMode'
     */
    readonly transportMode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LogisticsOrder, LogisticsOrder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LogisticsOrder.Props = keyof LogisticsOrder.Props,
  > = $Osdk.Instance<LogisticsOrder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LogisticsOrder.Props = keyof LogisticsOrder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LogisticsOrder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LogisticsOrder';
  primaryKeyApiName: 'orderId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LogisticsOrder.ObjectSet;
    props: LogisticsOrder.Props;
    linksType: LogisticsOrder.Links;
    strictProps: LogisticsOrder.StrictProps;
    requiredProps: 'orderId';
    apiName: 'LogisticsOrder';
    description: 'A supply-coordination order for raw material intake or finished product dispatch from the plant.';
    displayName: 'Logistics Order';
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
      drivingSchedule: $ObjectMetadata.Link<PlantSchedule, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'orderId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DispatchDate'
       */
      dispatchDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Fulfilled'
       */
      fulfilled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaterialType'
       */
      materialType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderId'
       */
      orderId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantityTonnes'
       */
      quantityTonnes: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduleId'
       */
      scheduleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransportMode'
       */
      transportMode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.LogisticsOrder';
    status: 'ACTIVE';
    titleProperty: 'orderId';
    type: 'object';
    visibility: undefined;
  };
}

export const LogisticsOrder = {
  type: 'object',
  apiName: 'LogisticsOrder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'orderId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LogisticsOrder',
  },
} satisfies LogisticsOrder & { internalDoNotUseMetadata: { rid: string } } as LogisticsOrder;
