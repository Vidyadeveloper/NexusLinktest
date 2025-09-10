
            class DataChangeRequestRequestSubmitChangeRequest extends HTMLElement {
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
        <h2>Submit Change Request</h2>
        <form id="form">
          
            <label for="changeId">Change ID</label>
            <input type="text" id="changeId" name="changeId" value="${this._formData["changeId"] || ""}" />
          
            <label for="affectedSystem">Affected System</label>
            <input type="text" id="affectedSystem" name="affectedSystem" value="${this._formData["affectedSystem"] || ""}" />
          
            <label for="requestedBy">Requested By</label>
            <input type="text" id="requestedBy" name="requestedBy" value="${this._formData["requestedBy"] || ""}" />
          
            <label for="changeDescription">Change Description</label>
            <input type="text" id="changeDescription" name="changeDescription" value="${this._formData["changeDescription"] || ""}" />
          
            <label for="requestedDate">Requested Date</label>
            <input type="text" id="requestedDate" name="requestedDate" value="${this._formData["requestedDate"] || ""}" />
          
          <button type="submit">Save</button>
        </form>
      </div>
    `;

    this.shadowRoot.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      const data = {};
      data["changeId"] = this.shadowRoot.querySelector("#changeId").value;
      data["affectedSystem"] = this.shadowRoot.querySelector("#affectedSystem").value;
      data["requestedBy"] = this.shadowRoot.querySelector("#requestedBy").value;
      data["changeDescription"] = this.shadowRoot.querySelector("#changeDescription").value;
      data["requestedDate"] = this.shadowRoot.querySelector("#requestedDate").value;
      this._formData = data;
      this.dispatchEvent(new CustomEvent("formSubmitted", { detail: data }));
    };
  }
}

customElements.define("data-change-request-request-submit-change-request", DataChangeRequestRequestSubmitChangeRequest);
export default DataChangeRequestRequestSubmitChangeRequest;
