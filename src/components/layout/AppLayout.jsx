import React from 'react';
import Navbar from '../Navbar';
import { Outlet, useLocation } from 'react-router-dom';
import Footer from '../footer';

export default function AppLayout() {
  const location = useLocation();

  return (
    <div className={`app-layout ${
      location.pathname === "/Offers" ? "offers-layout" : ""
    }`}>
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
}