
            class CustomerOnboardingIntakeCollectCustomerDetails extends HTMLElement {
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
        <h2>Collect Customer Details</h2>
        <form id="form">
          
            <label for="customerId">Customer ID</label>
            <input type="text" id="customerId" name="customerId" value="${this._formData["customerId"] || ""}" />
          
            <label for="name">Customer Name</label>
            <input type="text" id="name" name="name" value="${this._formData["name"] || ""}" />
          
            <label for="email">Email</label>
            <input type="text" id="email" name="email" value="${this._formData["email"] || ""}" />
          
            <label for="phone">Phone</label>
            <input type="text" id="phone" name="phone" value="${this._formData["phone"] || ""}" />
          
            <label for="address">Address</label>
            <input type="text" id="address" name="address" value="${this._formData["address"] || ""}" />
          
            <label for="createdDate">Created Date</label>
            <input type="text" id="createdDate" name="createdDate" value="${this._formData["createdDate"] || ""}" />
          
          <button type="submit">Save</button>
        </form>
      </div>
    `;

    this.shadowRoot.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      const data = {};
      data["customerId"] = this.shadowRoot.querySelector("#customerId").value;
      data["name"] = this.shadowRoot.querySelector("#name").value;
      data["email"] = this.shadowRoot.querySelector("#email").value;
      data["phone"] = this.shadowRoot.querySelector("#phone").value;
      data["address"] = this.shadowRoot.querySelector("#address").value;
      data["createdDate"] = this.shadowRoot.querySelector("#createdDate").value;
      this._formData = data;
      this.dispatchEvent(new CustomEvent("formSubmitted", { detail: data }));
    };
  }
}

customElements.define("customer-onboarding-intake-collect-customer-details", CustomerOnboardingIntakeCollectCustomerDetails);
export default CustomerOnboardingIntakeCollectCustomerDetails;
