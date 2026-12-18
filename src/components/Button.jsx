import React from "react";
import "./Button.css";

export default function Button({
  children,
  onAction,
  size = "medium",
  variation = "primary",
}) {
  // console.log(children, onAction )
  const buttonSizeClass = `btn-${size}`;
  const buttonVariationClass = `btn-${variation}`;

  // const firstName = "John";
  // const lastName = "Doe";

  // const fullName = `Jane Doe ${firstName} ${lastName}`;

  // console.log(fullName);

  return (
    <button
      className={`btn ${buttonSizeClass} ${buttonVariationClass}`}
      onClick={onAction}
    >
      {children}
    </button>
  );
}
