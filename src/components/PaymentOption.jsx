import React from "react";

export default function PaymentOption({ img , children }) {
  return (
    <div className="opt">
      {img}
      {children}
    </div>
  );
}
