import ItemCard from "./HomeItemCard";
import Burg from "../assets/menu.svg";
import { Link, useNavigate } from "react-router-dom";
import "./HomeExplore.css";
import Button from "./Button";
import { useEffect } from "react";

export default function HomeExplore() {
  const navigate = useNavigate();



  return (
    <div className="hexplore">
      <ItemCard img={Burg}>Burger</ItemCard>
      <ItemCard img={Burg}>Pizza</ItemCard>
      <ItemCard img={Burg}>Chicken</ItemCard>
      <ItemCard img={Burg}>Noodles</ItemCard>
      <ItemCard img={Burg}>Biriyani</ItemCard>
      <ItemCard img={Burg}>Drrinks</ItemCard>
      <ItemCard img={Burg}>
        <Button onAction={() => navigate("/Menu")}></Button>
      </ItemCard>
    </div>
  );
}
