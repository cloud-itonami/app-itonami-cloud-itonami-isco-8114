import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagPhysicalAnomaly {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anomalyFlag: {
      displayName: 'AnomalyFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    measurementId: {
      displayName: 'MeasurementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sensorZone: {
      displayName: 'SensorZone';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    temperatureCelsius: {
      displayName: 'TemperatureCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    vibrationHz: {
      displayName: 'VibrationHz';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Sets the anomalyFlag to true on a measurement record for escalation.
   */
  export interface Params {
    readonly anomalyFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measuredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly measurementId: ActionParam.PrimitiveType<'string'>;

    readonly sensorZone: ActionParam.PrimitiveType<'string'>;

    readonly temperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vibrationHz: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the anomalyFlag to true on a measurement record for escalation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagPhysicalAnomaly.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagPhysicalAnomaly.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the anomalyFlag to true on a measurement record for escalation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [anomalyFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [measuredAt]
 * @param {ActionParam.PrimitiveType<"string">} measurementId
 * @param {ActionParam.PrimitiveType<"string">} sensorZone
 * @param {ActionParam.PrimitiveType<"double">} temperatureCelsius
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} vibrationHz
 */
export interface flagPhysicalAnomaly extends ActionDefinition<flagPhysicalAnomaly.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagPhysicalAnomaly';
    description: 'Sets the anomalyFlag to true on a measurement record for escalation.';
    displayName: 'Flag Physical AI Anomaly';
    modifiedEntities: {
      PhysicalAiMeasurement: {
        created: true;
        modified: false;
      };
    };
    parameters: flagPhysicalAnomaly.ParamsDefinition;
    rid: 'ri.action.flag-physical-anomaly';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-physical-anomaly';

    signatures: flagPhysicalAnomaly.Signatures;
  };
  apiName: 'flagPhysicalAnomaly';
  type: 'action';
  unsanitizedApiName: 'flag-physical-anomaly';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagPhysicalAnomaly: flagPhysicalAnomaly = {
  apiName: 'flagPhysicalAnomaly',
  type: 'action',
  unsanitizedApiName: 'flag-physical-anomaly',
  osdkMetadata: $osdkMetadata,
};
