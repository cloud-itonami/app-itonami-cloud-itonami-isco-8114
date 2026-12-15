import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MineralPlantCrew } from './MineralPlantCrew.js';
import type { LogisticsOrder } from './LogisticsOrder.js';
import type { GovernorDecision } from './GovernorDecision.js';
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

export namespace PlantSchedule {
  export type PropertyKeys =
    | 'createdAt'
    | 'crewId'
    | 'decisionId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorApproved'
    | 'plantZone'
    | 'productionTarget'
    | 'scheduledEnd'
    | 'scheduledStart'
    | 'scheduleId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedCrews: $SingleLinkAccessor<MineralPlantCrew>;
    readonly drivenOrders: LogisticsOrder.ObjectSet;
    readonly governedSchedule: $SingleLinkAccessor<GovernorDecision>;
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
     *   display name: 'CrewId'
     */
    readonly crewId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorApproved'
     */
    readonly governorApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlantZone'
     */
    readonly plantZone: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductionTarget'
     */
    readonly productionTarget: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledEnd'
     */
    readonly scheduledEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledStart'
     */
    readonly scheduledStart: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduleId'
     */
    readonly scheduleId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<PlantSchedule, PlantSchedule.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PlantSchedule.Props = keyof PlantSchedule.Props,
  > = $Osdk.Instance<PlantSchedule, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PlantSchedule.Props = keyof PlantSchedule.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PlantSchedule extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PlantSchedule';
  primaryKeyApiName: 'scheduleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PlantSchedule.ObjectSet;
    props: PlantSchedule.Props;
    linksType: PlantSchedule.Links;
    strictProps: PlantSchedule.StrictProps;
    requiredProps: 'scheduleId';
    apiName: 'PlantSchedule';
    description: 'A production schedule for a mineral products plant covering kiln runs, crushing lines, and packaging sequences.';
    displayName: 'Plant Schedule';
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
      assignedCrews: $ObjectMetadata.Link<MineralPlantCrew, false>;
      drivenOrders: $ObjectMetadata.Link<LogisticsOrder, true>;
      governedSchedule: $ObjectMetadata.Link<GovernorDecision, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'scheduleId';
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
       *   display name: 'CrewId'
       */
      crewId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorApproved'
       */
      governorApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlantZone'
       */
      plantZone: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductionTarget'
       */
      productionTarget: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledEnd'
       */
      scheduledEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledStart'
       */
      scheduledStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduleId'
       */
      scheduleId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.PlantSchedule';
    status: 'ACTIVE';
    titleProperty: 'scheduleId';
    type: 'object';
    visibility: undefined;
  };
}

export const PlantSchedule = {
  type: 'object',
  apiName: 'PlantSchedule',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'scheduleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PlantSchedule',
  },
} satisfies PlantSchedule & { internalDoNotUseMetadata: { rid: string } } as PlantSchedule;
