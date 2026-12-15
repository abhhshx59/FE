import {Link} from "react-router-dom"
import lens from "../assets/magnifying-glass.svg";
import usericon from "../assets/user.svg";
import gi from "../assets/grocery-store.svg";
import "./CheckOut.css"

export default function CheckOut() {
  return(
    <div class="main">
      <div class="navbar">
        <h1>Foodie Express</h1>
        <div class="nav-links">
          <Link to="/">Home</Link>
          <Link to="/Menu">Menu</Link>
          <Link to="/Offers">Offers</Link>
          <Link to="/Orders">Orders</Link>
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