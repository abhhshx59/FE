import "./AddressCard.css";
import { FaHome, FaPhoneAlt } from "react-icons/fa";

export default function AddressCard({
  label = "Home",
  name = "Nijin",
  street = "Amboori PO",
  city = "Trivandrum",
  pincode = "686001",
  phone = "+91 98765 43210",
  isSelected = false,
  onSelect,
}) {
  return (
    <div
      className={`address-card ${isSelected ? "selected" : ""}`}
      onClick={onSelect}
    >
      <div className="address-header">
        <span className="address-label">
          <FaHome className="address-icon" /> {label}
        </span>
        {isSelected && <span className="selected-badge">Selected</span>}
      </div>

      <p className="address-name">{name}</p>
      <p className="address-text">{street}</p>
      <p className="address-text">
        {city} - {pincode}
      </p>

      <p className="address-phone">
        <FaPhoneAlt className="phone-icon" /> {phone}
      </p>
    </div>
  );
}
