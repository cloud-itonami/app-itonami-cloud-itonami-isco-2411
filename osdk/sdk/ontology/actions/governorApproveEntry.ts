import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace governorApproveEntry {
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
   * The independent Accounting Governor reviews and approves a proposed ledger entry, allowing it to be posted to the general ledger.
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
     * The independent Accounting Governor reviews and approves a proposed ledger entry, allowing it to be posted to the general ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: governorApproveEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<governorApproveEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * The independent Accounting Governor reviews and approves a proposed ledger entry, allowing it to be posted to the general ledger.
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
export interface governorApproveEntry extends ActionDefinition<governorApproveEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'governorApproveEntry';
    description: 'The independent Accounting Governor reviews and approves a proposed ledger entry, allowing it to be posted to the general ledger.';
    displayName: 'Governor Approve Ledger Entry';
    modifiedEntities: {
      LedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: governorApproveEntry.ParamsDefinition;
    rid: 'ri.action.governor-approve-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'governor-approve-entry';

    signatures: governorApproveEntry.Signatures;
  };
  apiName: 'governorApproveEntry';
  type: 'action';
  unsanitizedApiName: 'governor-approve-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const governorApproveEntry: governorApproveEntry = {
  apiName: 'governorApproveEntry',
  type: 'action',
  unsanitizedApiName: 'governor-approve-entry',
  osdkMetadata: $osdkMetadata,
};
