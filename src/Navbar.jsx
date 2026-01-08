import React from 'react'
import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav className='nav'>
    <div className='navbar'>
    <Link to="/">Home</Link> 
    <Link to="/about">About</Link>
    <Link to="/contact">Contact</Link>
    <Link to="/produit">Produit</Link>
    </div>
    </nav>
    
  )
}

export default Navbar
