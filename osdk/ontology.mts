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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2411 under ADR-2608130100 and ADR-0093.",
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

export const objPracticeEngagement = defineObject({
  apiName: "PracticeEngagement",
  displayName: "Practice Engagement",
  pluralDisplayName: "Practice Engagements",
  description: "A formal engagement between the independent accountant and a business entity for accounting services.",
  primaryKeyPropertyApiName: "engagementId",
  titlePropertyApiName: "engagementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    engagementId: str(),
    entityName: str(),
    serviceScope: str(),
    startTimestamp: ts(),
    endTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReceiptDocument = defineObject({
  apiName: "ReceiptDocument",
  displayName: "Receipt Document",
  pluralDisplayName: "Receipt Documents",
  description: "A scanned or uploaded financial receipt processed by the document-handling robot.",
  primaryKeyPropertyApiName: "documentId",
  titlePropertyApiName: "documentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    documentId: str(),
    sourceFileUri: str(),
    extractedAmount: dbl(),
    vendorName: str(),
    scanTimestamp: ts(),
    isReconciled: bool(),
    engagementId: str(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "A single line item in the practice's general ledger, proposed by the actor and gated by the governor.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    accountCode: str(),
    debitAmount: dbl(),
    creditAmount: dbl(),
    postingTimestamp: ts(),
    governorApproved: bool(),
    documentId: str(),
    auditId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxFilingRecord = defineObject({
  apiName: "TaxFilingRecord",
  displayName: "Tax Filing Record",
  pluralDisplayName: "Tax Filing Records",
  description: "A tax filing submission prepared by the practice, requiring human sign-off before dispatch.",
  primaryKeyPropertyApiName: "filingId",
  titlePropertyApiName: "filingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    filingId: str(),
    filingType: str(),
    filingPeriod: str(),
    totalTaxAmount: dbl(),
    submissionTimestamp: ts(),
    requiresHumanSignoff: bool(),
    engagementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotTaskAssignment = defineObject({
  apiName: "RobotTaskAssignment",
  displayName: "Robot Task Assignment",
  pluralDisplayName: "Robot Task Assignments",
  description: "An assignment of a specific document-handling task to the robotics actor for execution.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskType: str(),
    priority: int(),
    assignedTimestamp: ts(),
    completedTimestamp: ts(),
    isSafetyCritical: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerRecord = defineObject({
  apiName: "AuditLedgerRecord",
  displayName: "Audit Ledger Record",
  pluralDisplayName: "Audit Ledger Records",
  description: "An immutable audit trail entry recording every governor decision and actor action.",
  primaryKeyPropertyApiName: "auditId",
  titlePropertyApiName: "auditId",
  implementsInterfaces: interfaceMapping,
  properties: {
    auditId: str(),
    actorIdentity: str(),
    actionDescription: str(),
    decisionOutcome: str(),
    recordedTimestamp: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEngagementReceipts = defineLink({
  apiName: "engagementReceipts",
  one: {
    object: objPracticeEngagement,
    metadata: {
      apiName: "receiptDocuments",
      displayName: "receiptDocuments",
      pluralDisplayName: "receiptDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReceiptDocument,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "engagementId",
});

export const linkReceiptLedgerEntries = defineLink({
  apiName: "receiptLedgerEntries",
  one: {
    object: objReceiptDocument,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerEntry,
    metadata: {
      apiName: "sourceReceipt",
      displayName: "sourceReceipt",
      pluralDisplayName: "sourceReceipt",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "documentId",
});

export const linkEngagementTaxFilings = defineLink({
  apiName: "engagementTaxFilings",
  one: {
    object: objPracticeEngagement,
    metadata: {
      apiName: "taxFilingRecords",
      displayName: "taxFilingRecords",
      pluralDisplayName: "taxFilingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxFilingRecord,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "engagementId",
});

export const linkRobotTaskReceipts = defineLink({
  apiName: "robotTaskReceipts",
  one: {
    object: objRobotTaskAssignment,
    metadata: {
      apiName: "receiptDocuments",
      displayName: "receiptDocuments",
      pluralDisplayName: "receiptDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReceiptDocument,
    metadata: {
      apiName: "taskAssignment",
      displayName: "taskAssignment",
      pluralDisplayName: "taskAssignment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkAuditLedgerEntries = defineLink({
  apiName: "auditLedgerEntries",
  one: {
    object: objAuditLedgerRecord,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerEntry,
    metadata: {
      apiName: "auditRecord",
      displayName: "auditRecord",
      pluralDisplayName: "auditRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "auditId",
});

export const actionScanReceiptDocument = defineCreateObjectAction({
  objectType: objReceiptDocument,
  apiName: "scan-receipt-document",
  displayName: "Scan Receipt Document",
  description: "Dispatches the document-handling robot to scan and OCR-extract data from a physical receipt, creating a new ReceiptDocument record.",
  status: "active",
  parameterConfiguration: {
    documentId: reqStr(),
    sourceFileUri: reqStr(),
    extractedAmount: reqDbl(),
    vendorName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeLedgerEntry = defineCreateObjectAction({
  objectType: objLedgerEntry,
  apiName: "propose-ledger-entry",
  displayName: "Propose Ledger Entry",
  description: "The actor proposes a new ledger entry based on reconciled receipts; the entry is held pending until the Accounting Governor reviews it.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    accountCode: reqStr(),
    debitAmount: reqDbl(),
    creditAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGovernorApproveEntry = defineCreateObjectAction({
  objectType: objLedgerEntry,
  apiName: "governor-approve-entry",
  displayName: "Governor Approve Ledger Entry",
  description: "The independent Accounting Governor reviews and approves a proposed ledger entry, allowing it to be posted to the general ledger.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    accountCode: reqStr(),
    debitAmount: reqDbl(),
    creditAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPrepareTaxFiling = defineCreateObjectAction({
  objectType: objTaxFilingRecord,
  apiName: "prepare-tax-filing",
  displayName: "Prepare Tax Filing",
  description: "Generates a draft tax filing from reconciled ledger entries for a given engagement and fiscal period.",
  status: "active",
  parameterConfiguration: {
    filingId: reqStr(),
    filingType: reqStr(),
    filingPeriod: reqStr(),
    totalTaxAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitTaxFiling = defineCreateObjectAction({
  objectType: objTaxFilingRecord,
  apiName: "submit-tax-filing",
  displayName: "Submit Tax Filing",
  description: "Submits a prepared tax filing to the tax authority; requires human sign-off as a safety-critical action.",
  status: "active",
  parameterConfiguration: {
    filingId: reqStr(),
    filingType: reqStr(),
    filingPeriod: reqStr(),
    totalTaxAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignRobotTask = defineCreateObjectAction({
  objectType: objRobotTaskAssignment,
  apiName: "assign-robot-task",
  displayName: "Assign Robot Task",
  description: "Creates a new task assignment for the document-handling robot, specifying task type, priority, and whether governor gating is required.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskType: reqStr(),
    priority: reqInt(),
    assignedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
