import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <>
    <nav style={{display:"flex",justifyContent:"space-evenly"}}>
       <Link to={"/"}><span><h2>Home</h2></span></Link> 
       <Link to={"/about"}> <span><h2>About</h2></span></Link>
       <Link to={"/contact"}> <span><h2>Contact Us</h2></span></Link>
        <Link to={"/settings"}><span><h2>Settings</h2></span></Link>
    </nav>
    </>
  )
}

export default Header