import React from "react";
import { useState } from 'react'
import SplashScreen from "./components/splashscreen.jsx";
import Home from "./components/home";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Searchbar from "./components/searchbar";
import AuthPage from "./pages/auth";
import Add from "./pages/add";
import ContactSupport from "./pages/contactus"; 
import UserBookShowcase from "./pages/booklist";
<Route path="/book/:id" element={<BookDetails />} />

export default function App() {
  return (

    <div className="min-h-screen flex flex-col">
<SplashScreen/> 
<Navbar/>
<Home />
<Footer/>
    </div>
  );




}


