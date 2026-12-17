import foodImg from "../assets/menu.svg";
import "./hero.css"

export default function Hero(){
return(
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
    );
}