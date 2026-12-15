import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignRobotTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedTimestamp: {
      displayName: 'AssignedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    completedTimestamp: {
      displayName: 'CompletedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isSafetyCritical: {
      displayName: 'IsSafetyCritical';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    priority: {
      displayName: 'Priority';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    taskId: {
      displayName: 'TaskId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskType: {
      displayName: 'TaskType';
      multiplicity: false;
      nullable: false;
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
   * Creates a new task assignment for the document-handling robot, specifying task type, priority, and whether governor gating is required.
   */
  export interface Params {
    readonly assignedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly completedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSafetyCritical?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly priority: ActionParam.PrimitiveType<'integer'>;

    readonly taskId: ActionParam.PrimitiveType<'string'>;

    readonly taskType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new task assignment for the document-handling robot, specifying task type, priority, and whether governor gating is required.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignRobotTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignRobotTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new task assignment for the document-handling robot, specifying task type, priority, and whether governor gating is required.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assignedTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSafetyCritical]
 * @param {ActionParam.PrimitiveType<"integer">} priority
 * @param {ActionParam.PrimitiveType<"string">} taskId
 * @param {ActionParam.PrimitiveType<"string">} taskType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignRobotTask extends ActionDefinition<assignRobotTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignRobotTask';
    description: 'Creates a new task assignment for the document-handling robot, specifying task type, priority, and whether governor gating is required.';
    displayName: 'Assign Robot Task';
    modifiedEntities: {
      RobotTaskAssignment: {
        created: true;
        modified: false;
      };
    };
    parameters: assignRobotTask.ParamsDefinition;
    rid: 'ri.action.assign-robot-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-robot-task';

    signatures: assignRobotTask.Signatures;
  };
  apiName: 'assignRobotTask';
  type: 'action';
  unsanitizedApiName: 'assign-robot-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignRobotTask: assignRobotTask = {
  apiName: 'assignRobotTask',
  type: 'action',
  unsanitizedApiName: 'assign-robot-task',
  osdkMetadata: $osdkMetadata,
};
