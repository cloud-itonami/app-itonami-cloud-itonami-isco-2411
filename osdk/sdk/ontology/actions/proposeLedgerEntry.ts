import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeLedgerEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accountCode: {
      displayName: 'AccountCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditId: {
      displayName: 'AuditId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    creditAmount: {
      displayName: 'CreditAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    debitAmount: {
      displayName: 'DebitAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    documentId: {
      displayName: 'DocumentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    postingTimestamp: {
      displayName: 'PostingTimestamp';
      multiplicity: false;
      nullable: true;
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
   * The actor proposes a new ledger entry based on reconciled receipts; the entry is held pending until the Accounting Governor reviews it.
   */
  export interface Params {
    readonly accountCode: ActionParam.PrimitiveType<'string'>;

    readonly auditId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly creditAmount: ActionParam.PrimitiveType<'double'>;

    readonly debitAmount: ActionParam.PrimitiveType<'double'>;

    readonly documentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly postingTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * The actor proposes a new ledger entry based on reconciled receipts; the entry is held pending until the Accounting Governor reviews it.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeLedgerEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeLedgerEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * The actor proposes a new ledger entry based on reconciled receipts; the entry is held pending until the Accounting Governor reviews it.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} accountCode
 * @param {ActionParam.PrimitiveType<"string">} [auditId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} creditAmount
 * @param {ActionParam.PrimitiveType<"double">} debitAmount
 * @param {ActionParam.PrimitiveType<"string">} [documentId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [postingTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeLedgerEntry extends ActionDefinition<proposeLedgerEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeLedgerEntry';
    description: 'The actor proposes a new ledger entry based on reconciled receipts; the entry is held pending until the Accounting Governor reviews it.';
    displayName: 'Propose Ledger Entry';
    modifiedEntities: {
      LedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeLedgerEntry.ParamsDefinition;
    rid: 'ri.action.propose-ledger-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-ledger-entry';

    signatures: proposeLedgerEntry.Signatures;
  };
  apiName: 'proposeLedgerEntry';
  type: 'action';
  unsanitizedApiName: 'propose-ledger-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeLedgerEntry: proposeLedgerEntry = {
  apiName: 'proposeLedgerEntry',
  type: 'action',
  unsanitizedApiName: 'propose-ledger-entry',
  osdkMetadata: $osdkMetadata,
};
