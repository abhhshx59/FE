//import "./AppLayout.css";
import Navbar from "../Navbar";
import { Outlet } from "react-router-dom";
import Footer from "../footer";

export default function AppLayout() {
  return (
    <div className="app-layout">
      <Navbar className="navApplayout" />
      <Outlet />
      <Footer />
    </div>
  );
}
