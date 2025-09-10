
            class DataChangeRequestApprovalApprovalGate extends HTMLElement {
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
        <h2>Approval Gate</h2>
        <form id="form">
          
            <label for="changeId">Change ID</label>
            <input type="text" id="changeId" name="changeId" value="${this._formData["changeId"] || ""}" />
          
            <label for="approvalStatus">Approval Status</label>
            <input type="text" id="approvalStatus" name="approvalStatus" value="${this._formData["approvalStatus"] || ""}" />
          
          <button type="submit">Save</button>
        </form>
      </div>
    `;

    this.shadowRoot.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      const data = {};
      data["changeId"] = this.shadowRoot.querySelector("#changeId").value;
      data["approvalStatus"] = this.shadowRoot.querySelector("#approvalStatus").value;
      this._formData = data;
      this.dispatchEvent(new CustomEvent("formSubmitted", { detail: data }));
    };
  }
}

customElements.define("data-change-request-approval-approval-gate", DataChangeRequestApprovalApprovalGate);
export default DataChangeRequestApprovalApprovalGate;
