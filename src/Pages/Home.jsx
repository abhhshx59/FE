import foodImg from "../assets/menu.svg";
import reactLogo from "../assets/react.svg";
import lens from "../assets/magnifying-glass.svg";
import usericon from "../assets/user.svg";
import gi from "../assets/grocery-store.svg";
import wi from "../assets/warranty.svg";
import sco from "../assets/delivery-man.svg";
import stamp from "../assets/stamp.svg";
import "./Home.css";
import { Link } from "react-router-dom";

export default function Home() {
  return (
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
      <div class="wg">
        <div class="l">
          <h2>Order your favorite food in minutes</h2>
          <h3>
            Delicious Food <br /> Delivered to <br /> your Doorstep
          </h3>
          <p>
            Explore a wide variety of meals from our kitchen and delivered fresh
            and fast
          </p>
        </div>
        <div class="r">
          <img src={foodImg} alt="Food Image" class="fi" />
        </div>
      </div>
      <div class="explore">
        <h4>Explore Our Menu</h4>
        <div class="i1">
          <h2>Burger</h2>
        </div>
        <div class="i2">
          <h2>Pizza</h2>
        </div>
        <div class="i3">
          <h2>Chicken</h2>
        </div>
        <div class="i4">
          <h2>Noodles</h2>
        </div>
        <div class="i5">
          <Link to="/Menu">View All</Link>
        </div>
      </div>
      <div class="features">
        <div class="f1">
          <img src={wi} alt="Warranty Icon" class="fi" />
          <h3>Quality Assurance</h3>
          <p>
            We ensure that every meal is prepared with the highest quality
            ingredients and meets our strict standards.
          </p>
        </div>
        <div class="f1">
          <img src={sco} alt="Delivery Icon" class="fi" />
          <h3>Fast Delivery</h3>
          <p>
            Enjoy your favorite meals delivered to your doorstep within minutes
            of ordering.
          </p>
        </div>
        <div class="f1">
          <img src={stamp} alt="Stamp Icon" class="fi" />
          <h3>Trusted Brand</h3>
          <p>
            With years of experience, we've built a reputation for delivering
            exceptional food and service.
          </p>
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





