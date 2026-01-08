import React from 'react' 
import ReactDOM from "react-dom/client";
import { Routes, Route } from "react-router-dom";
import './App.css'
import Navbar from './Navbar';
import Produit from './produit';
import Contact from './Contact';
import Home from './Home';
import About from './About';
function App() {

  return (
    <div className="app">
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/produit" element={<Produit />} />

        </Routes>
      </div>
    </div>
  )
}

export default App
