import foodImg from "../assets/menu.svg";
import wi from "../assets/warranty.svg";
import sco from "../assets/delivery-man.svg";
import stamp from "../assets/stamp.svg";
import "./Home.css";
import { Link } from "react-router-dom";

export default function Home() {



  return (
    <div className="main">
      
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
        </div>
        <div className="r">
          <img src={foodImg} alt="Food Image" className="fi" />
        </div>
      </div>
      <div className="explore">
        <h4>Explore Our Menu</h4>
        <div className="i1">
          <h2>Burger</h2>
        </div>
        <div className="i2">
          <h2>Pizza</h2>
        </div>
        <div className="i3">
          <h2>Chicken</h2>
        </div>
        <div className="i4">
          <h2>Noodles</h2>
        </div>
        <div className="i5">
          <Link to="/Menu">View All</Link>
        </div>
      </div>
      <div className="features">
        <div className="f1">
          <img src={wi} alt="Warranty Icon" className="fi" />
          <h3>Quality Assurance</h3>
          <p>
            We ensure that every meal is prepared with the highest quality
            ingredients and meets our strict standards.
          </p>
        </div>
        <div className="f1">
          <img src={sco} alt="Delivery Icon" className="fi" />
          <h3>Fast Delivery</h3>
          <p>
            Enjoy your favorite meals delivered to your doorstep within minutes
            of ordering.
          </p>
        </div>
        <div className="f1">
          <img src={stamp} alt="Stamp Icon" className="fi" />
          <h3>Trusted Brand</h3>
          <p>
            With years of experience, we've built a reputation for delivering
            exceptional food and service.
          </p>
        </div>
      </div>
    
    </div>
  );
}
