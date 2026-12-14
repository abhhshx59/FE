import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Menus from "./Pages/Menu";
import Offers from "./Pages/Offer";
import Orders from "./Pages/Order";
import Cart from "./Pages/Cart";
import CheckOut from "./Pages/CheckOut";        



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/Menus" element={<Menus/>} /> 
        <Route path="/Offers" element={<Offers/>}/>
        <Route path="Orders" element={<Orders/>}/>
        <Route path="/Cart" element={<Cart/>}/>
        <Route path="/CheckOut" element={<CheckOut/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
