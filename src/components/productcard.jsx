
import { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import Ratings from "./Ratings";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="product_container">
      <div className="product_details">

        <div className="product_image">
          <img src={product?.img} alt={product?.name} />
        </div>

        <div className="product_info">
          <h2>{product?.name}</h2>

          <Ratings
            rating={product?.rating}
            reviews={product?.reviews}
          />

          <h3 className="price">₹{product?.price}</h3>

          <p className="description">
            Enjoy our delicious {product?.name}, freshly prepared
            with quality ingredients.
          </p>

          <div className="quantity">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
              -
            </button>

            <span>{quantity}</span>

            <button onClick={() => setQuantity(quantity + 1)}>
              +
            </button>
          </div>

          <button className="add_cart">
            <FaShoppingCart /> Add to Cart
          </button>

        </div>
      </div>
    </div>
  );
}
