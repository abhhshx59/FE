import React from "react";
import "./Loader.css";

export default function Loader({
  size = 40,
  color = "#3b82f6",
  text = "Loading...",
}) {
  const spinnerStyle = {
    width: `${size}px`,
    height: `${size}px`,
    borderWidth: `${Math.max(3, Math.round(size / 10))}px`,
    borderTopColor: color,
  };

  return (
    <div className="loader-container" role="status" aria-live="polite">
      <div className="spinner" style={spinnerStyle} />
      {text && <p className="loader-text">{text}</p>}
    </div>
  );
}
