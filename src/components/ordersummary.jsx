
import "./OrderSummary.css";

export default function OrderSummary() {
  return (
    <div className="order_summary">
      <h2>Order Summary</h2>

      <div className="summary_details">
        <p>Subtotal: ₹0</p>
        <p>Delivery Fee: ₹0</p>
        <hr />
        <h3>Total: ₹0</h3>
      </div>

      <button className="checkout_btn">
        Proceed to Checkout
      </button>
    </div>
  );
}
