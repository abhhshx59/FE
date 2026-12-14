import "./menu.css";
export default function Menus() {
  return (
    <div class="main">
      <div class="navbar">
        <h1>Foodie Express</h1>
        <div class="nav-links">
          <Link to="/">Home</Link>
          <Link to="/menus">Menu</Link>
          <Link to="Offers">Offers</Link>
          <Link to="Orders">Orders</Link>
              <Link to="#">
              <img src={lens} alt="Search Icon" class="ui" />
              </Link>
              <Link to="Orders">
              <img src={usericon} alt="User Icon" class="ui" />
              </Link>
              <Link to="Cart">
              <img src={gi} alt="Grocery Store Icon" class="ui" />
              </Link>
        </div>
        </div>
        </div>

  );
}
