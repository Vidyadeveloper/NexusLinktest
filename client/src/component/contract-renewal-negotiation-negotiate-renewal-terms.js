
            class ContractRenewalNegotiationNegotiateRenewalTerms extends HTMLElement {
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
        <h2>Negotiate Renewal Terms</h2>
        <form id="form">
          
            <label for="contractId">Contract ID</label>
            <input type="text" id="contractId" name="contractId" value="${this._formData["contractId"] || ""}" />
          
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
      data["contractValue"] = this.shadowRoot.querySelector("#contractValue").value;
      data["renewalWindow"] = this.shadowRoot.querySelector("#renewalWindow").value;
      this._formData = data;
      this.dispatchEvent(new CustomEvent("formSubmitted", { detail: data }));
    };
  }
}

customElements.define("contract-renewal-negotiation-negotiate-renewal-terms", ContractRenewalNegotiationNegotiateRenewalTerms);
export default ContractRenewalNegotiationNegotiateRenewalTerms;
