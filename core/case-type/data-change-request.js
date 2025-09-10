const BlazeCase = require("@blaze-case-ai/blaze-engine/core/case-type/blaze-case");

class DataChangeRequestCase extends BlazeCase {
  constructor() {
    super(
      "data-change-request",
      "Data Change Request",
      [
        {
          id: "Request",
          label: "Request",
          steps: [
            {
              id: "start",
              label: "Start",
              type: "start",
              status: "pending",
              view: "data-change-request-request-start",
              dataModelReference: { models: [] }
            },
            {
              id: "submit-change",
              label: "Submit Change Request",
              type: "manual",
              status: "pending",
              view: "data-change-request-request-submit-change-request",
              dataModelReference: { models: ["changeId", "affectedSystem", "requestedBy", "changeDescription", "requestedDate"] }
            },
            {
              id: "end",
              label: "End",
              type: "end",
              status: "pending",
              view: "data-change-request-request-end",
              dataModelReference: { models: [] }
            }
          ]
        },
        {
          id: "Impact_Analysis",
          label: "Impact Analysis",
          steps: [
            {
              id: "start",
              label: "Start",
              type: "start",
              status: "pending",
              view: "data-change-request-impact-analysis-start",
              dataModelReference: { models: [] }
            },
            {
              id: "assess-impact",
              label: "Assess Impact & Risk",
              type: "manual",
              status: "pending",
              view: "data-change-request-impact-analysis-assess-impact-&-risk",
              dataModelReference: { models: ["changeId", "impactAssessment", "affectedSystem"] }
            },
            {
              id: "end",
              label: "End",
              type: "end",
              status: "pending",
              view: "data-change-request-impact-analysis-end",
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
              view: "data-change-request-approval-start",
              dataModelReference: { models: [] }
            },
            {
              id: "approve-change",
              label: "Approval Gate",
              type: "manual",
              status: "pending",
              view: "data-change-request-approval-approval-gate",
              dataModelReference: { models: ["changeId", "approvalStatus"] }
            },
            {
              id: "end",
              label: "End",
              type: "end",
              status: "pending",
              view: "data-change-request-approval-end",
              dataModelReference: { models: [] }
            }
          ]
        },
        {
          id: "Implementation",
          label: "Implementation",
          steps: [
            {
              id: "start",
              label: "Start",
              type: "start",
              status: "pending",
              view: "data-change-request-implementation-start",
              dataModelReference: { models: [] }
            },
            {
              id: "implement-change",
              label: "Implement Change",
              type: "manual",
              status: "pending",
              view: "data-change-request-implementation-implement-change",
              dataModelReference: { models: ["changeId", "implementationDate", "status"] }
            },
            {
              id: "end",
              label: "End",
              type: "end",
              status: "pending",
              view: "data-change-request-implementation-end",
              dataModelReference: { models: [] }
            }
          ]
        },
        {
          id: "Validation",
          label: "Validation",
          steps: [
            {
              id: "start",
              label: "Start",
              type: "start",
              status: "pending",
              view: "data-change-request-validation-start",
              dataModelReference: { models: [] }
            },
            {
              id: "validate-change",
              label: "Post-Implementation Validation",
              type: "manual",
              status: "pending",
              view: "data-change-request-validation-post-implementation-validation",
              dataModelReference: { models: ["changeId", "postImplementationReview", "approvalStatus"] }
            },
            {
              id: "end",
              label: "End",
              type: "end",
              status: "pending",
              view: "data-change-request-validation-end",
              dataModelReference: { models: [] }
            }
          ]
        }
      ]
    );
  }
}

module.exports = new DataChangeRequestCase();