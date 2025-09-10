// Data Model: dm_contract
module.exports = {
  "id": "dm_contract",
  "label": "Contract",
  "description": "Contract and renewal metadata for customer engagements.",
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
      "id": "contractId",
      "label": "Contract ID",
      "type": "text",
      "description": "Unique identifier for the contract.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "customerId",
      "label": "Customer ID",
      "type": "text",
      "description": "Customer associated with the contract.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "startDate",
      "label": "Start Date",
      "type": "date",
      "description": "Contract effective date.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "endDate",
      "label": "End Date",
      "type": "date",
      "description": "Contract end or expiry date.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "contractValue",
      "label": "Contract Value",
      "type": "number",
      "description": "Monetary value of the contract.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "renewalWindow",
      "label": "Renewal Window",
      "type": "text",
      "description": "Preferred renewal notice window (e.g., 60 days).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "renewalDecisionDate",
      "label": "Renewal Decision Date",
      "type": "date",
      "description": "Date when renewal decision was made.",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    },
    {
      "id": "status",
      "label": "Contract Status",
      "type": "text",
      "description": "Current contract lifecycle status (Active, Expired, Pending Renewal).",
      "required": false,
      "unique": false,
      "indexed": false,
      "controlType": "text"
    }
  ],
  "extends": null,
  "isProtected": false
};