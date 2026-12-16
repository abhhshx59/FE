import { Link } from "react-router-dom";
import lens from "../assets/magnifying-glass.svg";
import usericon from "../assets/user.svg";
import gi from "../assets/grocery-store.svg";
import "./Cart.css";

export default function Cart() {
  return (
    <div class="main">
      <div class="navbar">
        <h1>Foodie Express</h1>
        <div class="nav-links">
          <Link to="/">Home</Link>
          <Link to="/Menu">Menu</Link>
          <Link to="/Offers">Offers</Link>
          <Link to="/Orders">Orders</Link>
          <div className="nav-icons">
            <Link to="#">
              <img src={lens} alt="Search Icon" class="ui" />
            </Link>
            <Link to="/Orders">
              <img src={usericon} alt="User Icon" class="ui" />
            </Link>
            <Link to="/Cart">
              <img src={gi} alt="Grocery Store Icon" class="ui" />
            </Link>
          </div>
        </div>
      </div>
      <div className="cart_container">
        <h2>My Cart</h2>

        <div className="cart_content">
          <div className="cart_items">
            <h3>Your Items</h3>
            <div className="empty_cart">
              <h2>Your cart is empty!</h2>
              <p>Looks like you haven't added anything to your cart yet.</p>
              <button>Explore Menu</button>
            </div>
          </div>
          <div className="order_summary">
            <h3>Order Summary</h3>

            <div className="summary_details">
              <p>Subtotal: ₹0</p>
              <p>Delivery Fee: ₹0</p>
            </div>

            <div className="summary_total">
              <h3>Total: ₹0</h3>
              <Link to="/CheckOut" className="checkout_btn">
                Proceed to Checkout ➔
              </Link>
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
