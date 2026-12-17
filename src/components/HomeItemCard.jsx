import "./HomeItemCard.css";

export default function ItemCard({ image, children }) {
  return (
    <div className="ItemCard">
      <img src={image} className="img" />
      <h4>{children}</h4>
    </div>
  );
}
