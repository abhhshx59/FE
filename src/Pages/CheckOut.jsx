import "./CheckOut.css";
import { Link } from "react-router-dom";
import { FaSearch, FaUser, FaShoppingCart } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { TiCreditCard } from "react-icons/ti";
import { IoIosLock } from "react-icons/io";



export default function CheckOut() {
  return (
    <div class="main">
      <div class="navbar">
        <h1>Foodie Express</h1>
        <div class="nav-links">
          <Link to="/">Home</Link>
          <Link to="/Menu">Menu</Link>
          <Link to="/Offers">Offers</Link>
          <Link to="/Orders">Orders</Link>
          <div class="nav-icons">
              <Link to="#">
                <FaSearch className="ui" /> 
              </Link>
              <Link to="/Orders">
                <FaUser className="ui"/>
              </Link>
              <Link to="/Cart">
                <FaShoppingCart className="ui" />
              </Link>
          </div>
        </div>
      </div>
      <div class="Body">
        <div class="Headtag">
          <h2>Checkout</h2>
          <h4>Complete your order details
          </h4>
          <div class="Hbox">
            <div class="L">
              <div class="fl">
                <FaLocationDot class="ui" />
                <h4>Delivery Address</h4>
              </div>
              <div class="pt">
                <TiCreditCard class="ui" />
                <h4>Payment Method</h4>
              </div>

            </div>
            <div class="R">
              <h4>Order Summary</h4>
              <div class="PO">
                <button>
                <IoIosLock class="ui" />
                <span>Place Order</span>
                </button>
              </div>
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
