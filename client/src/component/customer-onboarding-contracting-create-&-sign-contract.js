
            class CustomerOnboardingContractingCreate&SignContract extends HTMLElement {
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
        <h2>Create & Sign Contract</h2>
        <form id="form">
          
            <label for="contractId">Contract ID</label>
            <input type="text" id="contractId" name="contractId" value="${this._formData["contractId"] || ""}" />
          
            <label for="startDate">Start Date</label>
            <input type="text" id="startDate" name="startDate" value="${this._formData["startDate"] || ""}" />
          
            <label for="endDate">End Date</label>
            <input type="text" id="endDate" name="endDate" value="${this._formData["endDate"] || ""}" />
          
            <label for="contractValue">Contract Value</label>
            <input type="text" id="contractValue" name="contractValue" value="${this._formData["contractValue"] || ""}" />
          
            <label for="renewalWindow">Renewal Window</label>
            <input type="text" id="renewalWindow" name="renewalWindow" value="${this._formData["renewalWindow"] || ""}" />
          
          <button type="submit">Save</button>
        </form>
      </div>
    `;

    this.shadowRoot.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      const data = {};
      data["contractId"] = this.shadowRoot.querySelector("#contractId").value;
      data["startDate"] = this.shadowRoot.querySelector("#startDate").value;
      data["endDate"] = this.shadowRoot.querySelector("#endDate").value;
      data["contractValue"] = this.shadowRoot.querySelector("#contractValue").value;
      data["renewalWindow"] = this.shadowRoot.querySelector("#renewalWindow").value;
      this._formData = data;
      this.dispatchEvent(new CustomEvent("formSubmitted", { detail: data }));
    };
  }
}

customElements.define("customer-onboarding-contracting-create-&-sign-contract", CustomerOnboardingContractingCreate&SignContract);
export default CustomerOnboardingContractingCreate&SignContract;
