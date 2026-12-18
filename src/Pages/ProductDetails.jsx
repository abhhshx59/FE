import { useLocation } from "react-router-dom";
import ProductCard from "../components/productcard";

export default function ProductDetails() {
  const location = useLocation();
  const product = location.state?.product;

  if (!product) {
    return (
      <div className="product-page">
        <h2>Product not found</h2>
      </div>
    );
  }

  return (
    <div className="product-page">
      <ProductCard product={product} />
    </div>
  );
}
