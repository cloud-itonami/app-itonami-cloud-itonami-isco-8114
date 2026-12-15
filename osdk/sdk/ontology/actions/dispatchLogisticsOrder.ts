import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchLogisticsOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchDate: {
      displayName: 'DispatchDate';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fulfilled: {
      displayName: 'Fulfilled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    materialType: {
      displayName: 'MaterialType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityTonnes: {
      displayName: 'QuantityTonnes';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    scheduleId: {
      displayName: 'ScheduleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    transportMode: {
      displayName: 'TransportMode';
      multiplicity: false;
      nullable: true;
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
   * Marks a logistics order as fulfilled and records the dispatch event.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fulfilled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly materialType: ActionParam.PrimitiveType<'string'>;

    readonly orderId: ActionParam.PrimitiveType<'string'>;

    readonly quantityTonnes: ActionParam.PrimitiveType<'double'>;

    readonly scheduleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly transportMode?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a logistics order as fulfilled and records the dispatch event.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchLogisticsOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchLogisticsOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a logistics order as fulfilled and records the dispatch event.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [fulfilled]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} materialType
 * @param {ActionParam.PrimitiveType<"string">} orderId
 * @param {ActionParam.PrimitiveType<"double">} quantityTonnes
 * @param {ActionParam.PrimitiveType<"string">} [scheduleId]
 * @param {ActionParam.PrimitiveType<"string">} [transportMode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchLogisticsOrder extends ActionDefinition<dispatchLogisticsOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchLogisticsOrder';
    description: 'Marks a logistics order as fulfilled and records the dispatch event.';
    displayName: 'Dispatch Logistics Order';
    modifiedEntities: {
      LogisticsOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchLogisticsOrder.ParamsDefinition;
    rid: 'ri.action.dispatch-logistics-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-logistics-order';

    signatures: dispatchLogisticsOrder.Signatures;
  };
  apiName: 'dispatchLogisticsOrder';
  type: 'action';
  unsanitizedApiName: 'dispatch-logistics-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchLogisticsOrder: dispatchLogisticsOrder = {
  apiName: 'dispatchLogisticsOrder',
  type: 'action',
  unsanitizedApiName: 'dispatch-logistics-order',
  osdkMetadata: $osdkMetadata,
};
