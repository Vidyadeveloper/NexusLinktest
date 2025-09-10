
            class IncidentReportReviewPostIncidentReview extends HTMLElement {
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
        <h2>Post Incident Review</h2>
        <form id="form">
          
            <label for="incidentId">Incident ID</label>
            <input type="text" id="incidentId" name="incidentId" value="${this._formData["incidentId"] || ""}" />
          
            <label for="resolutionSummary">Resolution Summary</label>
            <input type="text" id="resolutionSummary" name="resolutionSummary" value="${this._formData["resolutionSummary"] || ""}" />
          
            <label for="status">Customer Status</label>
            <input type="text" id="status" name="status" value="${this._formData["status"] || ""}" />
          
          <button type="submit">Save</button>
        </form>
      </div>
    `;

    this.shadowRoot.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      const data = {};
      data["incidentId"] = this.shadowRoot.querySelector("#incidentId").value;
      data["resolutionSummary"] = this.shadowRoot.querySelector("#resolutionSummary").value;
      data["status"] = this.shadowRoot.querySelector("#status").value;
      this._formData = data;
      this.dispatchEvent(new CustomEvent("formSubmitted", { detail: data }));
    };
  }
}

customElements.define("incident-report-review-post-incident-review", IncidentReportReviewPostIncidentReview);
export default IncidentReportReviewPostIncidentReview;
