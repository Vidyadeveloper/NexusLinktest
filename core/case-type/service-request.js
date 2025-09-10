const BlazeCase = require("@blaze-case-ai/blaze-engine/core/case-type/blaze-case");

class ServiceRequestCase extends BlazeCase {
  constructor() {
    super(
      "service-request",
      "Service Request",
      [
        {
          id: "Submission",
          label: "Submission",
          steps: [
            {
              id: "start",
              label: "Start",
              type: "start",
              status: "pending",
              view: "service-request-submission-start",
              dataModelReference: { models: [] }
            },
            {
              id: "submit-request",
              label: "Submit Request",
              type: "manual",
              status: "pending",
              view: "service-request-submission-submit-request",
              dataModelReference: { models: ["requestId", "customerId", "serviceType", "priority", "description", "requestedDate"] }
            },
            {
              id: "end",
              label: "End",
              type: "end",
              status: "pending",
              view: "service-request-submission-end",
              dataModelReference: { models: [] }
            }
          ]
        },
        {
          id: "Assignment",
          label: "Assignment",
          steps: [
            {
              id: "start",
              label: "Start",
              type: "start",
              status: "pending",
              view: "service-request-assignment-start",
              dataModelReference: { models: [] }
            },
            {
              id: "assign-team",
              label: "Assign Team / Owner",
              type: "manual",
              status: "pending",
              view: "service-request-assignment-assign-team-/-owner",
              dataModelReference: { models: ["requestId", "status", "priority"] }
            },
            {
              id: "end",
              label: "End",
              type: "end",
              status: "pending",
              view: "service-request-assignment-end",
              dataModelReference: { models: [] }
            }
          ]
        },
        {
          id: "Fulfillment",
          label: "Fulfillment",
          steps: [
            {
              id: "start",
              label: "Start",
              type: "start",
              status: "pending",
              view: "service-request-fulfillment-start",
              dataModelReference: { models: [] }
            },
            {
              id: "fulfill-request",
              label: "Fulfill Service",
              type: "manual",
              status: "pending",
              view: "service-request-fulfillment-fulfill-service",
              dataModelReference: { models: ["requestId", "description", "resolvedDate", "status"] }
            },
            {
              id: "end",
              label: "End",
              type: "end",
              status: "pending",
              view: "service-request-fulfillment-end",
              dataModelReference: { models: [] }
            }
          ]
        },
        {
          id: "Closure",
          label: "Closure",
          steps: [
            {
              id: "start",
              label: "Start",
              type: "start",
              status: "pending",
              view: "service-request-closure-start",
              dataModelReference: { models: [] }
            },
            {
              id: "close-request",
              label: "Close Request",
              type: "manual",
              status: "pending",
              view: "service-request-closure-close-request",
              dataModelReference: { models: ["requestId", "resolvedDate", "status"] }
            },
            {
              id: "end",
              label: "End",
              type: "end",
              status: "pending",
              view: "service-request-closure-end",
              dataModelReference: { models: [] }
            }
          ]
        }
      ]
    );
  }
}

module.exports = new ServiceRequestCase();