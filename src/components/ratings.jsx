import "./Ratings.css";

export default function Ratings({ rating, reviews }) {
  return (
    <p className="rating">
      ⭐ {rating} ({reviews} Reviews)
    </p>
  );
}
