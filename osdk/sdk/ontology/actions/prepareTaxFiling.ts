import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace prepareTaxFiling {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    engagementId: {
      displayName: 'EngagementId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filingId: {
      displayName: 'FilingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filingPeriod: {
      displayName: 'FilingPeriod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filingType: {
      displayName: 'FilingType';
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
    requiresHumanSignoff: {
      displayName: 'RequiresHumanSignoff';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    submissionTimestamp: {
      displayName: 'SubmissionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalTaxAmount: {
      displayName: 'TotalTaxAmount';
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
  };

  /**
   * Generates a draft tax filing from reconciled ledger entries for a given engagement and fiscal period.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingId: ActionParam.PrimitiveType<'string'>;

    readonly filingPeriod: ActionParam.PrimitiveType<'string'>;

    readonly filingType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requiresHumanSignoff?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly submissionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalTaxAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates a draft tax filing from reconciled ledger entries for a given engagement and fiscal period.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: prepareTaxFiling.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<prepareTaxFiling.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates a draft tax filing from reconciled ledger entries for a given engagement and fiscal period.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [engagementId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} filingId
 * @param {ActionParam.PrimitiveType<"string">} filingPeriod
 * @param {ActionParam.PrimitiveType<"string">} filingType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHumanSignoff]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submissionTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} totalTaxAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface prepareTaxFiling extends ActionDefinition<prepareTaxFiling.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'prepareTaxFiling';
    description: 'Generates a draft tax filing from reconciled ledger entries for a given engagement and fiscal period.';
    displayName: 'Prepare Tax Filing';
    modifiedEntities: {
      TaxFilingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: prepareTaxFiling.ParamsDefinition;
    rid: 'ri.action.prepare-tax-filing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'prepare-tax-filing';

    signatures: prepareTaxFiling.Signatures;
  };
  apiName: 'prepareTaxFiling';
  type: 'action';
  unsanitizedApiName: 'prepare-tax-filing';
  osdkMetadata: typeof $osdkMetadata;
}

export const prepareTaxFiling: prepareTaxFiling = {
  apiName: 'prepareTaxFiling',
  type: 'action',
  unsanitizedApiName: 'prepare-tax-filing',
  osdkMetadata: $osdkMetadata,
};
