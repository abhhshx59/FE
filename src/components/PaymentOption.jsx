import React from "react";

export default function PaymentOption({ img , children }) {
  return (
    <div className="main">
      {img}
      {children}
    </div>
  );
}
