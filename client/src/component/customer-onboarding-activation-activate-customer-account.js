
            class CustomerOnboardingActivationActivateCustomerAccount extends HTMLElement {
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
        <h2>Activate Customer Account</h2>
        <form id="form">
          
            <label for="status">Customer Status</label>
            <input type="text" id="status" name="status" value="${this._formData["status"] || ""}" />
          
            <label for="contractId">Contract ID</label>
            <input type="text" id="contractId" name="contractId" value="${this._formData["contractId"] || ""}" />
          
            <label for="contractId">Contract ID</label>
            <input type="text" id="contractId" name="contractId" value="${this._formData["contractId"] || ""}" />
          
            <label for="contractId">Contract ID</label>
            <input type="text" id="contractId" name="contractId" value="${this._formData["contractId"] || ""}" />
          
          <button type="submit">Save</button>
        </form>
      </div>
    `;

    this.shadowRoot.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      const data = {};
      data["status"] = this.shadowRoot.querySelector("#status").value;
      data["contractId"] = this.shadowRoot.querySelector("#contractId").value;
      data["contractId"] = this.shadowRoot.querySelector("#contractId").value;
      data["contractId"] = this.shadowRoot.querySelector("#contractId").value;
      this._formData = data;
      this.dispatchEvent(new CustomEvent("formSubmitted", { detail: data }));
    };
  }
}

customElements.define("customer-onboarding-activation-activate-customer-account", CustomerOnboardingActivationActivateCustomerAccount);
export default CustomerOnboardingActivationActivateCustomerAccount;
