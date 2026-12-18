import ItemCard from "./HomeItemCard";
import Burg from "../assets/menu.svg";
import { Link } from "react-router-dom";
import "./HomeExplore.css";

export default function HomeExplore() {
  return (
    <div className="hexplore">
      <ItemCard img={Burg}>Burger</ItemCard>
      <ItemCard img={Burg}>Pizza</ItemCard>
      <ItemCard img={Burg}>Chicken</ItemCard>
      <ItemCard img={Burg}>Noodles</ItemCard>
      <Link to="/Menu">View All</Link>
    </div>
  );
}
