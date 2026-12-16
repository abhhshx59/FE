import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Menu from "./Pages/Menu";
import ProductDetails from "./Pages/ProductDetails";
import Offers from "./Pages/Offer";
import Orders from "./Pages/Order";
import Cart from "./Pages/Cart";
import CheckOut from "./Pages/CheckOut";
import Login from "./Pages/Lp"        



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/Menu" element={<Menu/>} /> 
        <Route path="/Offers" element={<Offers/>}/>
        <Route path="Orders" element={<Orders/>}/>
        <Route path="/Cart" element={<Cart/>}/>
        <Route path="/CheckOut" element={<CheckOut/>}/>
        <Route path="/Login" elment={<Login/>}/>
        <Route path="/ProductDetails" element={<ProductDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
