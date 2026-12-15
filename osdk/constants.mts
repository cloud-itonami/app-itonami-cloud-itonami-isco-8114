export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8114" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-811-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mineralplantcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8114" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mineral Products Plant Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 8114 (Cement, Stone and Other Mineral Products Machine Operators) covering plant scheduling, crew management, logistics coordination, and governor-gated decision governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mineral-plant-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MineralPlantCrew": "crewId",
  "PlantSchedule": "scheduleId",
  "LogisticsOrder": "orderId",
  "GovernorDecision": "decisionId",
  "CoordinationActorRun": "runId",
  "PhysicalAiMeasurement": "measurementId"
} as const;
export const ACTION_BINDINGS = {
  "approve-plant-schedule": {
    "objectType": "PlantSchedule",
    "primaryKey": "scheduleId"
  },
  "dispatch-logistics-order": {
    "objectType": "LogisticsOrder",
    "primaryKey": "orderId"
  },
  "start-coordination-run": {
    "objectType": "CoordinationActorRun",
    "primaryKey": "runId"
  },
  "flag-physical-anomaly": {
    "objectType": "PhysicalAiMeasurement",
    "primaryKey": "measurementId"
  },
  "deactivate-crew-shift": {
    "objectType": "MineralPlantCrew",
    "primaryKey": "crewId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
