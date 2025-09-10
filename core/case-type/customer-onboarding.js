const BlazeCase = require("@blaze-case-ai/blaze-engine/core/case-type/blaze-case");

class CustomerOnboardingCase extends BlazeCase {
  constructor() {
    super(
      "customer-onboarding",
      "Customer Onboarding",
      [
        {
          id: "Intake",
          label: "Intake",
          steps: [
            {
              id: "start",
              label: "Start",
              type: "start",
              status: "pending",
              view: "customer-onboarding-intake-start",
              dataModelReference: { models: [] }
            },
            {
              id: "collect-customer",
              label: "Collect Customer Details",
              type: "manual",
              status: "pending",
              view: "customer-onboarding-intake-collect-customer-details",
              dataModelReference: { models: ["customerId", "name", "email", "phone", "address", "createdDate"] }
            },
            {
              id: "end",
              label: "End",
              type: "end",
              status: "pending",
              view: "customer-onboarding-intake-end",
              dataModelReference: { models: [] }
            }
          ]
        },
        {
          id: "Verification",
          label: "Verification",
          steps: [
            {
              id: "start",
              label: "Start",
              type: "start",
              status: "pending",
              view: "customer-onboarding-verification-start",
              dataModelReference: { models: [] }
            },
            {
              id: "verify-identity",
              label: "Verify Identity & Contacts",
              type: "manual",
              status: "pending",
              view: "customer-onboarding-verification-verify-identity-&-contacts",
              dataModelReference: { models: ["customerId", "name", "email", "phone", "status"] }
            },
            {
              id: "end",
              label: "End",
              type: "end",
              status: "pending",
              view: "customer-onboarding-verification-end",
              dataModelReference: { models: [] }
            }
          ]
        },
        {
          id: "Contracting",
          label: "Contracting",
          steps: [
            {
              id: "start",
              label: "Start",
              type: "start",
              status: "pending",
              view: "customer-onboarding-contracting-start",
              dataModelReference: { models: [] }
            },
            {
              id: "create-contract",
              label: "Create & Sign Contract",
              type: "manual",
              status: "pending",
              view: "customer-onboarding-contracting-create-&-sign-contract",
              dataModelReference: { models: ["contractId", "startDate", "endDate", "contractValue", "renewalWindow"] }
            },
            {
              id: "end",
              label: "End",
              type: "end",
              status: "pending",
              view: "customer-onboarding-contracting-end",
              dataModelReference: { models: [] }
            }
          ]
        },
        {
          id: "Activation",
          label: "Activation",
          steps: [
            {
              id: "start",
              label: "Start",
              type: "start",
              status: "pending",
              view: "customer-onboarding-activation-start",
              dataModelReference: { models: [] }
            },
            {
              id: "activate-account",
              label: "Activate Customer Account",
              type: "manual",
              status: "pending",
              view: "customer-onboarding-activation-activate-customer-account",
              dataModelReference: { models: ["status", "contractId", "contractId", "contractId"] }
            },
            {
              id: "end",
              label: "End",
              type: "end",
              status: "pending",
              view: "customer-onboarding-activation-end",
              dataModelReference: { models: [] }
            }
          ]
        }
      ]
    );
  }
}

module.exports = new CustomerOnboardingCase();