import { FaArrowRight } from "react-icons/fa";
import foodImg from "../assets/menu.svg";
import Button from "./Button";
import "./hero.css";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";

export default function Hero() {
  function navigateToOrderPage() {
    <Link to="/Menu"></Link>;
  }

  return (
    <div className="wg">
      <div className="l">
        <h2>Order your favorite food in minutes</h2>
        <h3>
          Delicious Food <br /> Delivered to <br /> your Doorstep
        </h3>
        <p>
          Explore a wide variety of meals from our kitchen and delivered fresh
          and fast
        </p>
        <div className="heroButtons">
          <Button onAction={navigateToOrderPage} variation="success">
            <span className="orderbtn">
              <span>Order Now</span>
              <FaArrowRight />
            </span>
          </Button>
          <Button onAction={navigateToOrderPage} variation="default">
            View Menu
          </Button>
        </div>
      </div>
      <div className="r">
        <img src={foodImg} alt="Food Image" className="fi" />
      </div>
    </div>
  );
}
