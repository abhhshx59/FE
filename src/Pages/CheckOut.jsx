import "./CheckOut.css";
import { Link, useNavigate } from "react-router-dom";
import { FaSearch, FaUser, FaShoppingCart } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { TiCreditCard } from "react-icons/ti";
import { IoIosLock } from "react-icons/io";
import Payments from "../components/Payments";
import Button from "../components/Button";
import AddressCard from "./AddressCard";

export default function CheckOut() {
  const navigate = useNavigate();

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
                  <h3>Delivery Address</h3>
                </div>
                <div className="optn">
                  <input type="radio" name="address" />
                  <AddressCard
                    label="P1"
                    name="Gia Elza Joy"
                    street="Techgentsia Cherthala InfoPark"
                    city="Alappuzha"
                    pincode="680680"
                    phone="+91 80897 70898"
                  ></AddressCard>
                </div>
                <div className="optn">
                  <input type="radio" name="address" />
                  <AddressCard
                    label="Work"
                    name="Avanthika Vinod"
                    street="Techgentsia Cherthala InfoPark"
                    city="Alappuzha"
                    pincode="688536"
                    phone="+91 70129 89698"
                  ></AddressCard>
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
