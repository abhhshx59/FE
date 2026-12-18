import ItemCard from "./HomeItemCard";
import Burg from "../assets/hero.png"
import { Link } from "react-router-dom";
import "./HomeExplore.css"
export default function HomeExplore(){
    <div className="main">
        <ItemCard img={Burg}>Burger</ItemCard>
        <ItemCard img={Burg}>Pizza</ItemCard>
        <ItemCard img={Burg}>Chicken</ItemCard>
        <ItemCard img={Burg}>Noodles</ItemCard>
        <Link to="/Menu">View All</Link>
    </div>
}