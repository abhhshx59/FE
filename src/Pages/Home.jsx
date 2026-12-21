import wi from "../assets/warranty.svg";
import sco from "../assets/delivery-man.svg";
import stamp from "../assets/stamp.svg";
import "./Home.css";
import Hero from "../components/hero";
import HomeExplore from "../components/HomeExplore";
import "./Home.css";
import { useEffect } from "react";

export default function Home() {
  return (
    <div className="mainHome">
      <Hero />

      <div className="explore">
        <h4>Explore Our Menu</h4>
      </div>

      <HomeExplore />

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
