import React from 'react';
import './LoadingIndicator.css';

function LoadingIndicator() {
  return (
    <div className="loading-overlay">
      <div className="loading-spinner"></div>
      <div className="loading-text">Waiting Response...</div>
    </div>
  );
}

export default LoadingIndicator;
