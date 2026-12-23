import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaSearch,
  FaUser,
  FaShoppingCart,
  FaStar,
  FaHeart,
  FaPlus,
} from "react-icons/fa";
import "./menu.css";
import SearchButton from "../components/SearchButton";
import Loader from "../components/ui/Loader";

const CATEGORIES = [
  "All Items",
  "Burgers",
  "Pizza",
  "Chicken",
  "Noodles",
  "Biryani",
  "Drinks",
  "Desserts",
];

const MENU_ITEMS = [
  {
    id: 1,
    name: "Classic Burger",
    category: "Burgers",
    rating: "4.6",
    reviews: 320,
    price: 149,
    img: "https://images.pexels.com/photos/34491414/pexels-photo-34491414.jpeg",
  },
  {
    id: 2,
    name: "Margherita Pizza",
    category: "Pizza",
    rating: "4.5",
    reviews: 278,
    price: 299,
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=80",
  },
  {
    id: 3,
    name: "Fried Chicken",
    category: "Chicken",
    rating: "4.7",
    reviews: 410,
    price: 249,
    img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500&auto=format&fit=crop&q=80",
  },
  {
    id: 4,
    name: "Chicken Biryani",
    category: "Biryani",
    rating: "4.6",
    reviews: 356,
    price: 279,
    img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=80",
  },
  {
    id: 5,
    name: "Veg Noodles",
    category: "Noodles",
    rating: "4.4",
    reviews: 298,
    price: 199,
    img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&auto=format&fit=crop&q=80",
  },
  {
    id: 6,
    name: "French Fries",
    category: "Burgers",
    rating: "4.5",
    reviews: 502,
    price: 99,
    img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500&auto=format&fit=crop&q=80",
  },
];

export default function Menu() {
  const { pathname } = useLocation();
  const [selectedCategory, setSelectedCategory] = useState("All Items");
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState({});
  const [cartCount, setCartCount] = useState(2);

  const [isLoading, setIsLoading] = useState(false);
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    async function getFoodItems() {
      try {
        setIsLoading(true);
        const response = await fetch(
          `${import.meta.env.VITE_DIRECTUS_URL}/food-items`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              // Authentication: `Bearer ${import.meta.env.VITE_DIRECTUS_TOKEN}`,
            },
          },
        );

        // console.log(response);

        const foodItems = await response.json();
        setMenuItems(foodItems.data);
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    }

    getFoodItems();
  }, []);

  const toggleFavorite = (id) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // const filteredItems = MENU_ITEMS.filter((item) => {
  //   const matchesCategory =
  //     selectedCategory === "All Items" || item.category === selectedCategory;
  //   const matchesSearch = item.name
  //     .toLowerCase()
  //     .includes(searchQuery.trim().toLowerCase());
  //   return matchesCategory && matchesSearch;
  // });

  return (
    <div className="menu-page">
      <div className="menu-header-row">
        <div>
          <h1 className="menu-title">Our Menu</h1>
          <p className="menu-subtitle">
            Discover our delicious food items made with fresh ingredients.
          </p>
        </div>

        <div className="search-box">
          <SearchButton />
        </div>
      </div>

      <div className="menu-layout">
        <aside className="categories-sidebar">
          <h2>Categories</h2>
          <ul>
            {CATEGORIES.map((cat) => (
              <li key={cat}>
                <button
                  type="button"
                  className={
                    selectedCategory === cat ? "cat-btn active" : "cat-btn"
                  }
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <section className="menu-grid">
          {isLoading ? (

            
            <Loader />
          ) : (
            // <p className="food-price">Loading food items....</p>
            menuItems?.map((item) => (
              <article className="food-card" key={item.id}>
                <div className="card-top">
                  <button
                    type="button"
                    className={favorites[item.id] ? "fav-btn liked" : "fav-btn"}
                    onClick={() => toggleFavorite(item.id)}
                    aria-label={`Favorite ${item.name}`}
                  >
                    <FaHeart />
                  </button>
                </div>

                <Link
                  to="/ProductDetails"
                  state={{ product: item }}
                  className="food-link"
                >
                  <div className="food-img-wrap">
                    <img src={item.image} alt={item.name} />
                  </div>

                  <h3 className="food-name">{item.name}</h3>
                </Link>
                <p className="food-rating">
                  <FaStar className="star-icon" />
                  <span>
                    {/* {item.rating} ({item.reviews}) */}
                    {item.restaurant?.rating}
                  </span>
                </p>

                <div className="card-bottom">
                  <span className="food-price">₹{item.price}</span>
                  <button
                    type="button"
                    className="add-btn"
                    onClick={() => setCartCount((c) => c + 1)}
                    aria-label={`Add ${item.name} to cart`}
                  >
                    <FaPlus />
                  </button>
                </div>
              </article>
            ))
          )}
        </section>
      </div>
    </div>
  );
}
