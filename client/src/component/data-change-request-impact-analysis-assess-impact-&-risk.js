
            class DataChangeRequestImpactAnalysisAssessImpact&Risk extends HTMLElement {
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
        <h2>Assess Impact & Risk</h2>
        <form id="form">
          
            <label for="changeId">Change ID</label>
            <input type="text" id="changeId" name="changeId" value="${this._formData["changeId"] || ""}" />
          
            <label for="impactAssessment">Impact Assessment</label>
            <input type="text" id="impactAssessment" name="impactAssessment" value="${this._formData["impactAssessment"] || ""}" />
          
            <label for="affectedSystem">Affected System</label>
            <input type="text" id="affectedSystem" name="affectedSystem" value="${this._formData["affectedSystem"] || ""}" />
          
          <button type="submit">Save</button>
        </form>
      </div>
    `;

    this.shadowRoot.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      const data = {};
      data["changeId"] = this.shadowRoot.querySelector("#changeId").value;
      data["impactAssessment"] = this.shadowRoot.querySelector("#impactAssessment").value;
      data["affectedSystem"] = this.shadowRoot.querySelector("#affectedSystem").value;
      this._formData = data;
      this.dispatchEvent(new CustomEvent("formSubmitted", { detail: data }));
    };
  }
}

customElements.define("data-change-request-impact-analysis-assess-impact-&-risk", DataChangeRequestImpactAnalysisAssessImpact&Risk);
export default DataChangeRequestImpactAnalysisAssessImpact&Risk;
