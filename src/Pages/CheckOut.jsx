import "./CheckOut.css";
import { Link } from "react-router-dom";
import { FaSearch, FaUser, FaShoppingCart } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { TiCreditCard } from "react-icons/ti";
import { IoIosLock } from "react-icons/io";
import Payments from "../components/Payments";
import Button from "../components/Button";

export default function CheckOut() {
  return (
    <div class="main">
      <div class="Body">
        <div class="Headtag">
          <h2>Checkout</h2>
          <p>Complete your order details</p>
          <div class="Hbox">
            <div class="L">
              <div class="fl">
                <div className="Delivery-head">
                  <FaLocationDot />
                  <h3>Delivery Address</h3>
                </div>
              </div>
              <div class="pt">
                <Payments />
              </div>
            </div>
            <div class="R">
              <h4>Order Summary</h4>
              <Button className="placeOrder" size="large" variation="primary">
                <span className="pO-Icon">
                  {<IoIosLock />}
                  <span>Place Order</span>
                </span>
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div class="footer">
        <p>&copy; 2024 Foodie Express. All rights reserved.</p>
        <p>
          Contact Us <br /> Email:foodiexpress@complaints.msc <br /> Phone: +91
          9876543210
        </p>
      </div>
    </div>
  );
}
