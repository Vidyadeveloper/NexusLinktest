
            class ContractRenewalApprovalApproveRenewal extends HTMLElement {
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
        <h2>Approve Renewal</h2>
        <form id="form">
          
            <label for="contractId">Contract ID</label>
            <input type="text" id="contractId" name="contractId" value="${this._formData["contractId"] || ""}" />
          
            <label for="renewalDecisionDate">Renewal Decision Date</label>
            <input type="text" id="renewalDecisionDate" name="renewalDecisionDate" value="${this._formData["renewalDecisionDate"] || ""}" />
          
            <label for="status">Customer Status</label>
            <input type="text" id="status" name="status" value="${this._formData["status"] || ""}" />
          
          <button type="submit">Save</button>
        </form>
      </div>
    `;

    this.shadowRoot.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      const data = {};
      data["contractId"] = this.shadowRoot.querySelector("#contractId").value;
      data["renewalDecisionDate"] = this.shadowRoot.querySelector("#renewalDecisionDate").value;
      data["status"] = this.shadowRoot.querySelector("#status").value;
      this._formData = data;
      this.dispatchEvent(new CustomEvent("formSubmitted", { detail: data }));
    };
  }
}

customElements.define("contract-renewal-approval-approve-renewal", ContractRenewalApprovalApproveRenewal);
export default ContractRenewalApprovalApproveRenewal;
