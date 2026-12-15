import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace startCoordinationRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appRequested: {
      displayName: 'AppRequested';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    commitOk: {
      displayName: 'CommitOk';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentState: {
      displayName: 'CurrentState';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    measurementId: {
      displayName: 'MeasurementId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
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
   * Initiates a new MineralPlantCoordActor state-graph run at the :intake stage.
   */
  export interface Params {
    readonly appRequested?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly commitOk?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentState: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measurementId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new MineralPlantCoordActor state-graph run at the :intake stage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: startCoordinationRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<startCoordinationRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new MineralPlantCoordActor state-graph run at the :intake stage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [appRequested]
 * @param {ActionParam.PrimitiveType<"boolean">} [commitOk]
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentState
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [measurementId]
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface startCoordinationRun extends ActionDefinition<startCoordinationRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'startCoordinationRun';
    description: 'Initiates a new MineralPlantCoordActor state-graph run at the :intake stage.';
    displayName: 'Start Coordination Actor Run';
    modifiedEntities: {
      CoordinationActorRun: {
        created: true;
        modified: false;
      };
    };
    parameters: startCoordinationRun.ParamsDefinition;
    rid: 'ri.action.start-coordination-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'start-coordination-run';

    signatures: startCoordinationRun.Signatures;
  };
  apiName: 'startCoordinationRun';
  type: 'action';
  unsanitizedApiName: 'start-coordination-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const startCoordinationRun: startCoordinationRun = {
  apiName: 'startCoordinationRun',
  type: 'action',
  unsanitizedApiName: 'start-coordination-run',
  osdkMetadata: $osdkMetadata,
};
