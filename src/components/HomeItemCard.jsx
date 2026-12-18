import "./HomeItemCard.css";

export default function ItemCard({ img, children }) {
  return (
    <div className="item-card">
      <img src={img} className="img" />
      <h4>{children}</h4>
    </div>
  );
}
