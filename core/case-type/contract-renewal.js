const BlazeCase = require("@blaze-case-ai/blaze-engine/core/case-type/blaze-case");

class ContractRenewalCase extends BlazeCase {
  constructor() {
    super(
      "contract-renewal",
      "Contract Renewal",
      [
        {
          id: "Review",
          label: "Review",
          steps: [
            {
              id: "start",
              label: "Start",
              type: "start",
              status: "pending",
              view: "contract-renewal-review-start",
              dataModelReference: { models: [] }
            },
            {
              id: "review-contract",
              label: "Review Contract Details",
              type: "manual",
              status: "pending",
              view: "contract-renewal-review-review-contract-details",
              dataModelReference: { models: ["contractId", "customerId", "startDate", "endDate", "contractValue", "renewalWindow", "status"] }
            },
            {
              id: "end",
              label: "End",
              type: "end",
              status: "pending",
              view: "contract-renewal-review-end",
              dataModelReference: { models: [] }
            }
          ]
        },
        {
          id: "Negotiation",
          label: "Negotiation",
          steps: [
            {
              id: "start",
              label: "Start",
              type: "start",
              status: "pending",
              view: "contract-renewal-negotiation-start",
              dataModelReference: { models: [] }
            },
            {
              id: "negotiate-terms",
              label: "Negotiate Renewal Terms",
              type: "manual",
              status: "pending",
              view: "contract-renewal-negotiation-negotiate-renewal-terms",
              dataModelReference: { models: ["contractId", "contractValue", "renewalWindow"] }
            },
            {
              id: "end",
              label: "End",
              type: "end",
              status: "pending",
              view: "contract-renewal-negotiation-end",
              dataModelReference: { models: [] }
            }
          ]
        },
        {
          id: "Approval",
          label: "Approval",
          steps: [
            {
              id: "start",
              label: "Start",
              type: "start",
              status: "pending",
              view: "contract-renewal-approval-start",
              dataModelReference: { models: [] }
            },
            {
              id: "approve-renewal",
              label: "Approve Renewal",
              type: "manual",
              status: "pending",
              view: "contract-renewal-approval-approve-renewal",
              dataModelReference: { models: ["contractId", "renewalDecisionDate", "status"] }
            },
            {
              id: "end",
              label: "End",
              type: "end",
              status: "pending",
              view: "contract-renewal-approval-end",
              dataModelReference: { models: [] }
            }
          ]
        },
        {
          id: "Execution",
          label: "Execution",
          steps: [
            {
              id: "start",
              label: "Start",
              type: "start",
              status: "pending",
              view: "contract-renewal-execution-start",
              dataModelReference: { models: [] }
            },
            {
              id: "execute-renewal",
              label: "Execute Renewal / Update Contract",
              type: "manual",
              status: "pending",
              view: "contract-renewal-execution-execute-renewal-/-update-contract",
              dataModelReference: { models: ["contractId", "startDate", "endDate", "status"] }
            },
            {
              id: "end",
              label: "End",
              type: "end",
              status: "pending",
              view: "contract-renewal-execution-end",
              dataModelReference: { models: [] }
            }
          ]
        }
      ]
    );
  }
}

module.exports = new ContractRenewalCase();