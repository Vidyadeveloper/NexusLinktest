
            class IncidentReportReportedLogIncident extends HTMLElement {
         constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._formData = {};
    this.render();
  }

  get formData() { return this._formData; }
  set formData(data) { this._formData = data; this.render(); }

  render() {
    this.shadowRoot.innerHTML = `
      <style>/* styling */</style>
      <div>
        <h2>Log Incident</h2>
        <form id="form">
          
            <label for="incidentId">Incident ID</label>
            <input type="text" id="incidentId" name="incidentId" value="${this._formData["incidentId"] || ""}" />
          
            <label for="customerId">Customer ID</label>
            <input type="text" id="customerId" name="customerId" value="${this._formData["customerId"] || ""}" />
          
            <label for="reportedBy">Reported By</label>
            <input type="text" id="reportedBy" name="reportedBy" value="${this._formData["reportedBy"] || ""}" />
          
            <label for="severity">Severity</label>
            <input type="text" id="severity" name="severity" value="${this._formData["severity"] || ""}" />
          
            <label for="impact">Impact</label>
            <input type="text" id="impact" name="impact" value="${this._formData["impact"] || ""}" />
          
            <label for="description">Description</label>
            <input type="text" id="description" name="description" value="${this._formData["description"] || ""}" />
          
            <label for="reportedDate">Reported Date</label>
            <input type="text" id="reportedDate" name="reportedDate" value="${this._formData["reportedDate"] || ""}" />
          
          <button type="submit">Save</button>
        </form>
      </div>
    `;

    this.shadowRoot.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      const data = {};
      data["incidentId"] = this.shadowRoot.querySelector("#incidentId").value;
      data["customerId"] = this.shadowRoot.querySelector("#customerId").value;
      data["reportedBy"] = this.shadowRoot.querySelector("#reportedBy").value;
      data["severity"] = this.shadowRoot.querySelector("#severity").value;
      data["impact"] = this.shadowRoot.querySelector("#impact").value;
      data["description"] = this.shadowRoot.querySelector("#description").value;
      data["reportedDate"] = this.shadowRoot.querySelector("#reportedDate").value;
      this._formData = data;
      this.dispatchEvent(new CustomEvent("formSubmitted", { detail: data }));
    };
  }
}

customElements.define("incident-report-reported-log-incident", IncidentReportReportedLogIncident);
export default IncidentReportReportedLogIncident;
