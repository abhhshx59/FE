import "./CheckOut.css";
import { Link, useNavigate } from "react-router-dom";
import { FaSearch, FaUser, FaShoppingCart } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { TiCreditCard } from "react-icons/ti";
import { IoIosLock } from "react-icons/io";
import Payments from "../components/Payments";
import Button from "../components/Button";
import AddressCard from "../components/AddressCard";
import { useState } from "react";

const addresses = [
  {
    id: 1,
    label: "Home",
    name: "Abhishek",
    street: "Near College Road, Pathamuttam",
    city: "Kottayam",
    pincode: "686532",
    phone: "+91 98765 43210",
  },
  {
    id: 2,
    label: "Hostel / PG",
    name: "Abhishek",
    street: "Main Road, Chingavanam",
    city: "Kottayam",
    pincode: "686531",
    phone: "+91 98765 43210",
  },
];

export default function CheckOut() {
  const navigate = useNavigate();
  const [selectedAddressId, setSelectedAddressId] = useState(1);

  return (
    <div className="main">
      <div className="Body">
        <div className="Headtag">
          <h2>Checkout</h2>
          <p>Complete your order details</p>
          <div className="Hbox">
            <div className="L">
              <div className="fl">
                <div className="Delivery-head">
                  <FaLocationDot />
                  <h2>Delivery Address</h2>
                </div>
                <div className="address-list">
                  {addresses.map((addr) => (
                    <AddressCard
                      key={addr.id}
                      {...addr}
                      isSelected={selectedAddressId === addr.id}
                      onSelect={() => setSelectedAddressId(addr.id)}
                    />
                  ))}
                </div>
              </div>
              <div className="pt">
                <Payments />
              </div>
            </div>
            <div className="R">
              <h4>Order Summary</h4>
              <Button
                className="placeOrder"
                size="large"
                variation="primary"
                onAction={() => navigate("/Success")}
              >
                <span className="pO-Icon">
                  {<IoIosLock />}
                  <span>Place Order</span>
                </span>
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div className="footer">
        <p>&copy; 2024 Foodie Express. All rights reserved.</p>
        <p>
          Contact Us <br /> Email:foodiexpress@complaints.msc <br /> Phone: +91
          9876543210
        </p>
      </div>
    </div>
  );
}
