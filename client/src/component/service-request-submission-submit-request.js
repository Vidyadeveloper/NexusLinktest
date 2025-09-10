
            class ServiceRequestSubmissionSubmitRequest extends HTMLElement {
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
        <h2>Submit Request</h2>
        <form id="form">
          
            <label for="requestId">Request ID</label>
            <input type="text" id="requestId" name="requestId" value="${this._formData["requestId"] || ""}" />
          
            <label for="customerId">Customer ID</label>
            <input type="text" id="customerId" name="customerId" value="${this._formData["customerId"] || ""}" />
          
            <label for="serviceType">Service Type</label>
            <input type="text" id="serviceType" name="serviceType" value="${this._formData["serviceType"] || ""}" />
          
            <label for="priority">Priority</label>
            <input type="text" id="priority" name="priority" value="${this._formData["priority"] || ""}" />
          
            <label for="description">Description</label>
            <input type="text" id="description" name="description" value="${this._formData["description"] || ""}" />
          
            <label for="requestedDate">Requested Date</label>
            <input type="text" id="requestedDate" name="requestedDate" value="${this._formData["requestedDate"] || ""}" />
          
          <button type="submit">Save</button>
        </form>
      </div>
    `;

    this.shadowRoot.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      const data = {};
      data["requestId"] = this.shadowRoot.querySelector("#requestId").value;
      data["customerId"] = this.shadowRoot.querySelector("#customerId").value;
      data["serviceType"] = this.shadowRoot.querySelector("#serviceType").value;
      data["priority"] = this.shadowRoot.querySelector("#priority").value;
      data["description"] = this.shadowRoot.querySelector("#description").value;
      data["requestedDate"] = this.shadowRoot.querySelector("#requestedDate").value;
      this._formData = data;
      this.dispatchEvent(new CustomEvent("formSubmitted", { detail: data }));
    };
  }
}

customElements.define("service-request-submission-submit-request", ServiceRequestSubmissionSubmitRequest);
export default ServiceRequestSubmissionSubmitRequest;
