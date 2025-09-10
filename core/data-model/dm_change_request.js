// Data Model: dm_change_request
module.exports = {
  "id": "dm_change_request",
  "label": "Change Request",
  "description": "Requests to change systems, data, or configurations.",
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
      "id": "changeId",
      "label": "Change ID",
      "type": "text",
      "description": "Unique identifier for the change request.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "affectedSystem",
      "label": "Affected System",
      "type": "text",
      "description": "System or module affected by the change.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "requestedBy",
      "label": "Requested By",
      "type": "text",
      "description": "Requester name or identifier.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "changeDescription",
      "label": "Change Description",
      "type": "text",
      "description": "Detailed description of the proposed change.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "impactAssessment",
      "label": "Impact Assessment",
      "type": "text",
      "description": "Assessment of impact, risks and rollback plan.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "requestedDate",
      "label": "Requested Date",
      "type": "date",
      "description": "Date the change was requested.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "approvalStatus",
      "label": "Approval Status",
      "type": "text",
      "description": "Approval state for the change (Pending, Approved, Rejected).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "implementationDate",
      "label": "Implementation Date",
      "type": "date",
      "description": "Date when the change was implemented.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "postImplementationReview",
      "label": "Post Implementation Review",
      "type": "text",
      "description": "Notes from post-implementation validation.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    }
  ],
  "extends": null,
  "isProtected": false
};