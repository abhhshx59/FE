import React from 'react'
import Navbar from '../Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../footer'

export default function AppLayout() {
  return (
    <div className="app-layout">
        <Navbar/>
        <Outlet />
        <Footer/>
        
    </div>
  )
}
