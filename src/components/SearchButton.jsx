import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import "./SearchButton.css";

export default function SearchButton() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="SearchButton">
      <FaSearch className="search-input-icon" />
      <input
        id="menu-search"
        type="text"
        placeholder="Search for food..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
}
