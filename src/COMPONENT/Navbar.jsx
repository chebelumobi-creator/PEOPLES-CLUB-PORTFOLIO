import React from 'react'
import { Link } from 'react-router-dom'
import Home from '../PAGE/Home'
import Contact from '../PAGE/Contact'
import About from '../PAGE/About'
import Login from '../PAGE/Login'

const Navbar = () => {
  return (
    <div>
        <Link to="/">Home</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/about">About</Link>
        <Link to="/login">Login</Link>
    
    </div>
  )
}

export default Navbar