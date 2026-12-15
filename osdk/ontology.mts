import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8114 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMineralPlantCrew = defineObject({
  apiName: "MineralPlantCrew",
  displayName: "Mineral Plant Crew",
  pluralDisplayName: "Mineral Plant Crews",
  description: "A crew of machine operators assigned to a mineral products plant, tracking staffing and shift assignments.",
  primaryKeyPropertyApiName: "crewId",
  titlePropertyApiName: "crewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    crewId: str(),
    crewName: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    operatorCount: int(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlantSchedule = defineObject({
  apiName: "PlantSchedule",
  displayName: "Plant Schedule",
  pluralDisplayName: "Plant Schedules",
  description: "A production schedule for a mineral products plant covering kiln runs, crushing lines, and packaging sequences.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    plantZone: str(),
    productionTarget: dbl(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    governorApproved: bool(),
    crewId: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLogisticsOrder = defineObject({
  apiName: "LogisticsOrder",
  displayName: "Logistics Order",
  pluralDisplayName: "Logistics Orders",
  description: "A supply-coordination order for raw material intake or finished product dispatch from the plant.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    materialType: str(),
    quantityTonnes: dbl(),
    dispatchDate: ts(),
    transportMode: str(),
    fulfilled: bool(),
    scheduleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A governor-gated decision record produced by the MineralPlantCoordGovernor during the :govern -> :decide pipeline stage.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    governorTimestamp: ts(),
    safetyScore: dbl(),
    qualityScore: dbl(),
    continuityScore: dbl(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoordinationActorRun = defineObject({
  apiName: "CoordinationActorRun",
  displayName: "Coordination Actor Run",
  pluralDisplayName: "Coordination Actor Runs",
  description: "A single execution of the MineralPlantCoordActor state-graph pipeline (:intake -> :advise -> :govern -> :decide -> :commit).",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    currentState: str(),
    startedAt: ts(),
    completedAt: ts(),
    commitOk: bool(),
    appRequested: bool(),
    measurementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicalAiMeasurement = defineObject({
  apiName: "PhysicalAiMeasurement",
  displayName: "Physical AI Measurement",
  pluralDisplayName: "Physical AI Measurements",
  description: "A measurement record produced by the physai_measure.py script for plant physics monitoring.",
  primaryKeyPropertyApiName: "measurementId",
  titlePropertyApiName: "measurementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    measurementId: str(),
    sensorZone: str(),
    vibrationHz: dbl(),
    temperatureCelsius: dbl(),
    measuredAt: ts(),
    anomalyFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewAssignedToSchedule = defineLink({
  apiName: "crewAssignedToSchedule",
  one: {
    object: objMineralPlantCrew,
    metadata: {
      apiName: "assignedSchedules",
      displayName: "assignedSchedules",
      pluralDisplayName: "assignedSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlantSchedule,
    metadata: {
      apiName: "assignedCrews",
      displayName: "assignedCrews",
      pluralDisplayName: "assignedCrews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "crewId",
});

export const linkScheduleDrivesLogistics = defineLink({
  apiName: "scheduleDrivesLogistics",
  one: {
    object: objPlantSchedule,
    metadata: {
      apiName: "drivenOrders",
      displayName: "drivenOrders",
      pluralDisplayName: "drivenOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLogisticsOrder,
    metadata: {
      apiName: "drivingSchedule",
      displayName: "drivingSchedule",
      pluralDisplayName: "drivingSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scheduleId",
});

export const linkActorRunProducesDecision = defineLink({
  apiName: "actorRunProducesDecision",
  one: {
    object: objCoordinationActorRun,
    metadata: {
      apiName: "producedDecisions",
      displayName: "producedDecisions",
      pluralDisplayName: "producedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "producingRun",
      displayName: "producingRun",
      pluralDisplayName: "producingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkDecisionGovernsSchedule = defineLink({
  apiName: "decisionGovernsSchedule",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governingDecisions",
      displayName: "governingDecisions",
      pluralDisplayName: "governingDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlantSchedule,
    metadata: {
      apiName: "governedSchedule",
      displayName: "governedSchedule",
      pluralDisplayName: "governedSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkMeasurementFeedsActorRun = defineLink({
  apiName: "measurementFeedsActorRun",
  one: {
    object: objPhysicalAiMeasurement,
    metadata: {
      apiName: "feedingMeasurements",
      displayName: "feedingMeasurements",
      pluralDisplayName: "feedingMeasurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoordinationActorRun,
    metadata: {
      apiName: "fedRun",
      displayName: "fedRun",
      pluralDisplayName: "fedRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "measurementId",
});

export const actionApprovePlantSchedule = defineCreateObjectAction({
  objectType: objPlantSchedule,
  apiName: "approve-plant-schedule",
  displayName: "Approve Plant Schedule",
  description: "Sets governorApproved to true on a plant schedule after governor review passes.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    plantZone: reqStr(),
    productionTarget: reqDbl(),
    scheduledStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchLogisticsOrder = defineCreateObjectAction({
  objectType: objLogisticsOrder,
  apiName: "dispatch-logistics-order",
  displayName: "Dispatch Logistics Order",
  description: "Marks a logistics order as fulfilled and records the dispatch event.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    materialType: reqStr(),
    quantityTonnes: reqDbl(),
    dispatchDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartCoordinationRun = defineCreateObjectAction({
  objectType: objCoordinationActorRun,
  apiName: "start-coordination-run",
  displayName: "Start Coordination Actor Run",
  description: "Initiates a new MineralPlantCoordActor state-graph run at the :intake stage.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    currentState: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagPhysicalAnomaly = defineCreateObjectAction({
  objectType: objPhysicalAiMeasurement,
  apiName: "flag-physical-anomaly",
  displayName: "Flag Physical AI Anomaly",
  description: "Sets the anomalyFlag to true on a measurement record for escalation.",
  status: "active",
  parameterConfiguration: {
    measurementId: reqStr(),
    sensorZone: reqStr(),
    vibrationHz: reqDbl(),
    temperatureCelsius: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateCrewShift = defineCreateObjectAction({
  objectType: objMineralPlantCrew,
  apiName: "deactivate-crew-shift",
  displayName: "Deactivate Crew Shift",
  description: "Sets activeStatus to false, closing out the crew's current shift.",
  status: "active",
  parameterConfiguration: {
    crewId: reqStr(),
    crewName: reqStr(),
    shiftStart: reqTs(),
    shiftEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
