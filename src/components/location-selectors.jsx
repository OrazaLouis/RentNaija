import { useState } from "react";
import { NIGERIA_STATE_LGAS } from "../data/nigeria-state-lgas.js";

function LocationSelectors({
  idPrefix,
  asFormFields = false,
  initialState = "",
  initialLga = "",
  stateFieldName,
  lgaFieldName,
  stateLabel = "State or FCT *",
  lgaLabel = "Local Government Area *",
}) {
  const [selectedState, setSelectedState] = useState(initialState);
  const [selectedLga, setSelectedLga] = useState(initialLga);
  const stateId = `${idPrefix}-state`;
  const lgaId = `${idPrefix}-lga`;
  const states = Object.keys(NIGERIA_STATE_LGAS);
  const localGovernments = selectedState
    ? [...NIGERIA_STATE_LGAS[selectedState]].sort((first, second) =>
        first.localeCompare(second)
      )
    : [];
  const stateName = stateFieldName || (asFormFields ? "state" : `${idPrefix}State`);
  const lgaName = lgaFieldName || (asFormFields ? "lga" : `${idPrefix}Lga`);

  function handleStateChange(event) {
    setSelectedState(event.target.value);
    setSelectedLga("");
  }

  const stateSelect = (
    <select
      id={stateId}
      name={stateName}
      value={selectedState}
      required={asFormFields}
      aria-label={asFormFields ? undefined : "Select state"}
      onChange={handleStateChange}
    >
      <option value="">Select state</option>
      {states.map((state) => (
        <option key={state} value={state}>
          {state === "FCT" ? "Federal Capital Territory (FCT)" : state}
        </option>
      ))}
    </select>
  );

  const lgaSelect = (
    <select
      id={lgaId}
      name={lgaName}
      value={selectedLga}
      required={asFormFields}
      disabled={!selectedState}
      aria-label={asFormFields ? undefined : "Select local government"}
      onChange={(event) => setSelectedLga(event.target.value)}
    >
      <option value="">
        {selectedState ? "Select local government" : "Select state first"}
      </option>
      {localGovernments.map((localGovernment) => (
        <option key={localGovernment} value={localGovernment}>
          {localGovernment}
        </option>
      ))}
    </select>
  );

  if (!asFormFields) {
    return (
      <details className="nav-location-menu">
        <summary
          className="nav-location-trigger"
          aria-label="Choose a state and local government"
          title="Choose a state and local government"
        >
          <span aria-hidden="true">⋮</span>
        </summary>
        <div className="nav-location-panel">
          {stateSelect}
          {lgaSelect}
        </div>
      </details>
    );
  }

  return (
    <>
      <div className="form-group">
        <label htmlFor={stateId}>{stateLabel}</label>
        {stateSelect}
      </div>
      <div className="form-group">
        <label htmlFor={lgaId}>{lgaLabel}</label>
        {lgaSelect}
      </div>
    </>
  );
}

export default LocationSelectors;
