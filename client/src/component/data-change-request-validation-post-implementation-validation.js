
            class DataChangeRequestValidationPostImplementationValidation extends HTMLElement {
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
        <h2>Post-Implementation Validation</h2>
        <form id="form">
          
            <label for="changeId">Change ID</label>
            <input type="text" id="changeId" name="changeId" value="${this._formData["changeId"] || ""}" />
          
            <label for="postImplementationReview">Post Implementation Review</label>
            <input type="text" id="postImplementationReview" name="postImplementationReview" value="${this._formData["postImplementationReview"] || ""}" />
          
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
      data["postImplementationReview"] = this.shadowRoot.querySelector("#postImplementationReview").value;
      data["approvalStatus"] = this.shadowRoot.querySelector("#approvalStatus").value;
      this._formData = data;
      this.dispatchEvent(new CustomEvent("formSubmitted", { detail: data }));
    };
  }
}

customElements.define("data-change-request-validation-post-implementation-validation", DataChangeRequestValidationPostImplementationValidation);
export default DataChangeRequestValidationPostImplementationValidation;
