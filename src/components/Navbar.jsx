import React, { useState } from "react";
import "./Navbar.css";
import { FaSearch, FaUser, FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";
import SearchButton from "./SearchButton";

export default function Navbar() {
  const [showSearch, setShowSearch] = useState(false);

  return (
    <div className="navbar">
      <Link to="/" className="logo">
        <span>FoodieExpress</span>
      </Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/Menu">Menu</Link>
        <Link to="/Offers">Offers</Link>
        <Link to="/Orders">Orders</Link>
      </div>
      <div className="nav-icons">
        <FaSearch className="ui" onClick={() => setShowSearch(!showSearch)} />
        {showSearch && (
          <div className="search-popup">
            <SearchButton />
          </div>
        )}
        <Link to="/Login">
          <FaUser className="ui" />
        </Link>
        <Link to="/Cart">
          <FaShoppingCart className="ui" />
        </Link>
      </div>
    </div>
  );
}
