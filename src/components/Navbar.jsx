import React from 'react'
import { FaSearch, FaUser, FaShoppingCart } from "react-icons/fa";
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <div class="navbar">
        <Link to="/" className="logo">
          <h1>FoodieExpress</h1>
        </Link>
        <div class="nav-links">
          <Link to="/">Home</Link>
          <Link to="/Menu">Menu</Link>
          <Link to="/Offers">Offers</Link>
          <Link to="/Orders">Orders</Link>
          <div class="nav-icons">
              <Link to="#">
                <FaSearch className="ui" /> 
              </Link>
              <Link to="/Login">
                <FaUser className="ui"/>
              </Link>
              <Link to="/Cart">
                <FaShoppingCart className="ui" />
                
              </Link>
          </div>
        </div>
      </div>
  )
}
