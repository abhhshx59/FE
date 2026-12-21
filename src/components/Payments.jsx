import React, { useState } from "react";
import "./Payments.css";
import { MdPayments, MdOutlineQrCodeScanner } from "react-icons/md";
import { HiOutlineCash } from "react-icons/hi";
import { FaCreditCard } from "react-icons/fa";

const paymentMethods = [
  {
    id: "cod",
    label: "Cash on Delivery (COD)",
    icon: <HiOutlineCash className="payment-icon" />,
  },
  {
    id: "upi",
    label: "UPI (Scan & Pay)",
    icon: <MdOutlineQrCodeScanner className="payment-icon" />,
  },
  {
    id: "card",
    label: "Card / Net Banking",
    icon: <FaCreditCard className="payment-icon" />,
  },
];

export default function Payments() {
  const [selectedPayment, setSelectedPayment] = useState("cod");

  return (
    <div className="payments-section">
      <div className="head">
        <MdPayments className="payment-Icon" />
        <h2>Payment Method</h2>
      </div>

      <div className="Options">
        {paymentMethods.map((method) => {
          const isSelected = selectedPayment === method.id;

          return (
            <div
              key={method.id}
              className={`optn ${isSelected ? "selected" : ""}`}
              onClick={() => setSelectedPayment(method.id)}
            >
              <div className="optn-left">
                {method.icon}
                <span>{method.label}</span>
              </div>
              {isSelected && <span className="selected-badge">Selected</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
