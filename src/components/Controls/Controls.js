import React from "react";
import "./Controls.css";
function Controls({ onPredict, disabled }) {
  return (
    <div className="controls-container">
      <button
        onClick={onPredict}
        className="btn"
        disabled={disabled}
      >
        Predict
      </button>
    </div>
  );
}
export default Controls;