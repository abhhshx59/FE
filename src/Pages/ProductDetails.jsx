import { Link, useLocation } from "react-router-dom";
import "./ProductDetails.css";
import { FaShoppingCart } from "react-icons/fa";

export default function ProductDetails() {
  const location = useLocation();
  const product = location.state?.product;
  return (
    <div className="main">
      <div className="navbar">
        <h1>Foodie Express</h1>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/Menu">Menu</Link>
          <Link to="/Offers">Offers</Link>
          <Link to="/Orders">Orders</Link>
          <Link to="/Cart">Cart</Link>
        </div>
      </div>

      <div className="product_container">
        <div className="product_details">
          <div className="product_image">
            <img src={product?.img} alt={product?.name} />
          </div>

          <div className="product_info">
            <h2>{product?.name}</h2>

            <p className="rating">
              ⭐ {product?.rating} ({product?.reviews} Reviews)
            </p>

            <h3 className="price">₹{product?.price}</h3>

            <p className="description">
              Enjoy our delicious {product?.name}, freshly prepared with quality
              ingredients.
            </p>

            <div className="quantity">
              <button>-</button>
              <span>1</span>
              <button>+</button>
            </div>

            <button className="add_cart">
              <FaShoppingCart /> Add to Cart
            </button>
          </div>
        </div>
      </div>

      <div className="footer">
        <p>&copy; 2024 Foodie Express. All rights reserved.</p>
      </div>
    </div>
  );
}
