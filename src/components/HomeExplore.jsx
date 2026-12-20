import ItemCard from "./HomeItemCard";
import Burg from "../assets/menu.svg";
import { Link } from "react-router-dom";
import "./HomeExplore.css";

export function GoToMenu() {
  return (
    <div>
      <Link to="/Menu" />
    </div>
  );
}

export default function HomeExplore() {
  return (
    <div className="hexplore">
      <ItemCard img={Burg}>Burger</ItemCard>
      <ItemCard img={Burg}>Pizza</ItemCard>
      <ItemCard img={Burg}>Chicken</ItemCard>
      <ItemCard img={Burg}>Noodles</ItemCard>
      <ItemCard img={Burg}>Biriyani</ItemCard>
      <ItemCard img={Burg}>Drrinks</ItemCard>
      <ItemCard img={Burg} onClick={GoToMenu}></ItemCard>
    </div>
  );
}
