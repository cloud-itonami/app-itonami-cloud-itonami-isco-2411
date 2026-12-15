export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2411" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-241-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.accountingpracticeisco2411" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2411" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Accounting Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an ISCO-08 2411 accounting practice where a document-handling robot performs receipt scanning and ledger reconciliation under an independent Accounting Governor that gates safety" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/accounting-practice-isco-2411-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PracticeEngagement": "engagementId",
  "ReceiptDocument": "documentId",
  "LedgerEntry": "entryId",
  "TaxFilingRecord": "filingId",
  "RobotTaskAssignment": "taskId",
  "AuditLedgerRecord": "auditId"
} as const;
export const ACTION_BINDINGS = {
  "scan-receipt-document": {
    "objectType": "ReceiptDocument",
    "primaryKey": "documentId"
  },
  "propose-ledger-entry": {
    "objectType": "LedgerEntry",
    "primaryKey": "entryId"
  },
  "governor-approve-entry": {
    "objectType": "LedgerEntry",
    "primaryKey": "entryId"
  },
  "prepare-tax-filing": {
    "objectType": "TaxFilingRecord",
    "primaryKey": "filingId"
  },
  "submit-tax-filing": {
    "objectType": "TaxFilingRecord",
    "primaryKey": "filingId"
  },
  "assign-robot-task": {
    "objectType": "RobotTaskAssignment",
    "primaryKey": "taskId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
