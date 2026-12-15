import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyMunicipalityFacts {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    departmentName: {
      displayName: 'DepartmentName';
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
    entityId: {
      displayName: 'EntityId';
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
    hasGap: {
      displayName: 'HasGap';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastVerifiedDate: {
      displayName: 'LastVerifiedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    memberCount: {
      displayName: 'MemberCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    municipalityName: {
      displayName: 'MunicipalityName';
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
   * Triggers re-verification of municipality-axis facts for a Honduran municipality record.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departmentName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasGap?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastVerifiedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly memberCount: ActionParam.PrimitiveType<'integer'>;

    readonly municipalityName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers re-verification of municipality-axis facts for a Honduran municipality record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyMunicipalityFacts.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyMunicipalityFacts.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers re-verification of municipality-axis facts for a Honduran municipality record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} departmentName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasGap]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedDate]
 * @param {ActionParam.PrimitiveType<"integer">} memberCount
 * @param {ActionParam.PrimitiveType<"string">} municipalityName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyMunicipalityFacts extends ActionDefinition<verifyMunicipalityFacts.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyMunicipalityFacts';
    description: 'Triggers re-verification of municipality-axis facts for a Honduran municipality record.';
    displayName: 'Verify Municipality Facts';
    modifiedEntities: {
      MunicipalityRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyMunicipalityFacts.ParamsDefinition;
    rid: 'ri.action.verify-municipality-facts';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-municipality-facts';

    signatures: verifyMunicipalityFacts.Signatures;
  };
  apiName: 'verifyMunicipalityFacts';
  type: 'action';
  unsanitizedApiName: 'verify-municipality-facts';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyMunicipalityFacts: verifyMunicipalityFacts = {
  apiName: 'verifyMunicipalityFacts',
  type: 'action',
  unsanitizedApiName: 'verify-municipality-facts',
  osdkMetadata: $osdkMetadata,
};
