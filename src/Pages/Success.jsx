import React from "react";
import "./Success.css";
import { useNavigate } from "react-router-dom";
import { MdVerified } from "react-icons/md";
import Button from "../components/Button";

export default function Success() {
  const navigate = useNavigate();
  return (
    <div className="successPage">
      <MdVerified className="pIcon" />
      <h2 className="pText">Your Order has been confirmed !</h2>
      <p className="sText">Delivery Partner will reach you soon.</p>
      <Button
        className="redirect"
        variation="default"
        size="large"
        onAction={() => navigate("/")}
      >
        Back to home
      </Button>
    </div>
  );
}
