// Data Model: dm_incident
module.exports = {
  "id": "dm_incident",
  "label": "Incident",
  "description": "Incident reporting and resolution records.",
  "isEditable": true,
  "attributes": [
    {
      "id": "id",
      "type": "string",
      "label": "ID",
      "required": true,
      "unique": true,
      "indexed": true
    },
    {
      "id": "description",
      "type": "string",
      "label": "Description",
      "defaultValue": ""
    },
    {
      "id": "startDate",
      "type": "date",
      "label": "Start Date",
      "required": true
    },
    {
      "id": "endDate",
      "type": "date",
      "label": "End Date"
    },
    {
      "id": "createdBy",
      "type": "string",
      "label": "Created By",
      "accessControl": {
        "read": [
          "admin"
        ],
        "write": [
          "admin"
        ]
      }
    },
    {
      "id": "createdAt",
      "type": "datetime",
      "label": "Created At"
    },
    {
      "id": "status",
      "type": "string",
      "label": "Status",
      "defaultValue": "draft",
      "allowedValues": [
        "draft",
        "active",
        "inactive",
        "archived"
      ]
    },
    {
      "id": "version",
      "type": "number",
      "label": "Version",
      "defaultValue": 1
    },
    {
      "id": "createdAge",
      "type": "computed",
      "label": "Age (days)",
      "dependencies": [
        "createdAt"
      ]
    },
    {
      "id": "incidentId",
      "label": "Incident ID",
      "type": "text",
      "description": "Unique identifier for the incident.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "customerId",
      "label": "Customer ID",
      "type": "text",
      "description": "Reference to the customer involved in the incident.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "reportedBy",
      "label": "Reported By",
      "type": "text",
      "description": "Name or ID of the reporter.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "severity",
      "label": "Severity",
      "type": "text",
      "description": "Incident severity (e.g., Critical, Major, Minor).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "impact",
      "label": "Impact",
      "type": "text",
      "description": "Brief summary of incident impact.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "description",
      "label": "Description",
      "type": "text",
      "description": "Detailed description of the incident.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "reportedDate",
      "label": "Reported Date",
      "type": "date",
      "description": "Date/time when the incident was reported.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "resolutionSummary",
      "label": "Resolution Summary",
      "type": "text",
      "description": "Summary of resolution actions taken.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "resolutionDate",
      "label": "Resolution Date",
      "type": "date",
      "description": "Date the incident was resolved.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "status",
      "label": "Status",
      "type": "text",
      "description": "Current incident status (e.g., New, Triaged, Resolved, Closed).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    }
  ],
  "extends": null,
  "isProtected": false
};