
            class ServiceRequestFulfillmentFulfillService extends HTMLElement {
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
        <h2>Fulfill Service</h2>
        <form id="form">
          
            <label for="requestId">Request ID</label>
            <input type="text" id="requestId" name="requestId" value="${this._formData["requestId"] || ""}" />
          
            <label for="description">Description</label>
            <input type="text" id="description" name="description" value="${this._formData["description"] || ""}" />
          
            <label for="resolvedDate">Resolved Date</label>
            <input type="text" id="resolvedDate" name="resolvedDate" value="${this._formData["resolvedDate"] || ""}" />
          
            <label for="status">Customer Status</label>
            <input type="text" id="status" name="status" value="${this._formData["status"] || ""}" />
          
          <button type="submit">Save</button>
        </form>
      </div>
    `;

    this.shadowRoot.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      const data = {};
      data["requestId"] = this.shadowRoot.querySelector("#requestId").value;
      data["description"] = this.shadowRoot.querySelector("#description").value;
      data["resolvedDate"] = this.shadowRoot.querySelector("#resolvedDate").value;
      data["status"] = this.shadowRoot.querySelector("#status").value;
      this._formData = data;
      this.dispatchEvent(new CustomEvent("formSubmitted", { detail: data }));
    };
  }
}

customElements.define("service-request-fulfillment-fulfill-service", ServiceRequestFulfillmentFulfillService);
export default ServiceRequestFulfillmentFulfillService;
