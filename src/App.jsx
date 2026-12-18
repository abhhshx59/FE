import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Menu from "./Pages/Menu";
import ProductDetails from "./Pages/ProductDetails";
import Offers from "./Pages/Offer";
import Orders from "./Pages/Order";
import Cart from "./Pages/Cart";
import CheckOut from "./Pages/CheckOut";
import Login from "./Pages/Lp";
import "./App.css";
import AppLayout from "./components/layout/AppLayout";

<style>
  @import
  url('https://fonts.googleapis.com/css2?family=El+Messiri:wght@400..700&family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&family=Red+Hat+Display:ital,wght@0,300..900;1,300..900&family=Slackey&display=swap');
</style>;

function App() {
  return (
    <BrowserRouter>
      <Routes>
<<<<<<< Updated upstream
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/Menu" element={<Menu />} />
          <Route path="/Offers" element={<Offers />} />
          <Route path="Orders" element={<Orders />} />
          <Route path="/Cart" element={<Cart />} />
          <Route path="/CheckOut" element={<CheckOut />} />
          <Route path="/ProductDetails" element={<ProductDetails/>}/>
        </Route>
        <Route path="/Login" elment={<Login />} />
=======
        <Route path="/" element={<Home/>} />
        <Route path="/Menu" element={<Menu/>} /> 
          <Route path="/ProductDetails" element={<ProductDetails />} />
        <Route path="/Offers" element={<Offers/>}/>
        <Route path="Orders" element={<Orders/>}/>
        <Route path="/Cart" element={<Cart/>}/>
        <Route path="/CheckOut" element={<CheckOut/>}/>
        <Route path="/Login" elment={<Login/>}/>
>>>>>>> Stashed changes
      </Routes>
    </BrowserRouter>
  );
}

export default App;
