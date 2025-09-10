const BlazeCase = require("@blaze-case-ai/blaze-engine/core/case-type/blaze-case");

class IncidentReportCase extends BlazeCase {
  constructor() {
    super(
      "incident-report",
      "Incident Report",
      [
        {
          id: "Reported",
          label: "Reported",
          steps: [
            {
              id: "start",
              label: "Start",
              type: "start",
              status: "pending",
              view: "incident-report-reported-start",
              dataModelReference: { models: [] }
            },
            {
              id: "log-incident",
              label: "Log Incident",
              type: "manual",
              status: "pending",
              view: "incident-report-reported-log-incident",
              dataModelReference: { models: ["incidentId", "customerId", "reportedBy", "severity", "impact", "description", "reportedDate"] }
            },
            {
              id: "end",
              label: "End",
              type: "end",
              status: "pending",
              view: "incident-report-reported-end",
              dataModelReference: { models: [] }
            }
          ]
        },
        {
          id: "Triage",
          label: "Triage",
          steps: [
            {
              id: "start",
              label: "Start",
              type: "start",
              status: "pending",
              view: "incident-report-triage-start",
              dataModelReference: { models: [] }
            },
            {
              id: "triage-incident",
              label: "Triage & Prioritize",
              type: "manual",
              status: "pending",
              view: "incident-report-triage-triage-&-prioritize",
              dataModelReference: { models: ["incidentId", "severity", "impact", "status"] }
            },
            {
              id: "end",
              label: "End",
              type: "end",
              status: "pending",
              view: "incident-report-triage-end",
              dataModelReference: { models: [] }
            }
          ]
        },
        {
          id: "Resolution",
          label: "Resolution",
          steps: [
            {
              id: "start",
              label: "Start",
              type: "start",
              status: "pending",
              view: "incident-report-resolution-start",
              dataModelReference: { models: [] }
            },
            {
              id: "resolve-incident",
              label: "Resolve Incident",
              type: "manual",
              status: "pending",
              view: "incident-report-resolution-resolve-incident",
              dataModelReference: { models: ["incidentId", "resolutionSummary", "resolutionDate", "status"] }
            },
            {
              id: "end",
              label: "End",
              type: "end",
              status: "pending",
              view: "incident-report-resolution-end",
              dataModelReference: { models: [] }
            }
          ]
        },
        {
          id: "Review",
          label: "Review",
          steps: [
            {
              id: "start",
              label: "Start",
              type: "start",
              status: "pending",
              view: "incident-report-review-start",
              dataModelReference: { models: [] }
            },
            {
              id: "post-incident-review",
              label: "Post Incident Review",
              type: "manual",
              status: "pending",
              view: "incident-report-review-post-incident-review",
              dataModelReference: { models: ["incidentId", "resolutionSummary", "status"] }
            },
            {
              id: "end",
              label: "End",
              type: "end",
              status: "pending",
              view: "incident-report-review-end",
              dataModelReference: { models: [] }
            }
          ]
        }
      ]
    );
  }
}

module.exports = new IncidentReportCase();