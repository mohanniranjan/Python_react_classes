import { Link } from "react-router-dom";
import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import Axios from "./Axios";

function Header() {
  const { cart } = useContext(CartContext);
  return (
    <>
      <nav
        style={{
          display: "flex",
          justifyContent: "space-evenly",
          background: "#eee",
          padding: "10px",
        }}
      >
        <Link to={"/"}>
          <span>
            <h2>Home</h2>
          </span>
        </Link>
        <Link to={"/about"}>
          {" "}
          <span>
            <h2>About</h2>
          </span>
        </Link>
        <Link to={"/contact"}>
          {" "}
          <span>
            <h2>Contact Us</h2>
          </span>
        </Link>
        <Link to={"/settings"}>
          <span>
            <h2>Settings</h2>
          </span>
        </Link>
        <Link to={"/register"}> Register</Link>
        ,
        <Link to={"/cart"}>
          <p> Cart Items: {cart.length}</p>
        </Link>
        <Axios/>
      </nav>
    </>
  );
}

export default Header;
