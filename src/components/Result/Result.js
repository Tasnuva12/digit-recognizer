import React from "react";
import "./Result.css";

function Result({ prediction, confidence, isLoading }) {
  // ← Add isLoading prop

  // Show loading spinner while predicting
  if (isLoading) {
    return (
      <div className="result-container result-loading">
        <div className="spinner"></div>
        <p className="result-message">Analyzing your drawing...</p>
      </div>
    );
  }

  if (prediction === null) {
    return (
      <div className="result-container result-empty">
        <p className="result-message">Draw a digit and click Predict!</p>
      </div>
    );
  }

  return (
    <div className="result-container result-success">
      <h2 className="result-title">Prediction Result:</h2>
      <div className="result-digit">{prediction}</div>
      <div className="result-confidence">
        <div className="confidence-bar">
          <div
            className="confidence-fill"
            style={{ width: `${confidence}%` }}
          ></div>
        </div>
        <p className="confidence-text">{confidence.toFixed(1)}% Confident</p>
      </div>
    </div>
  );
}

export default Result;
