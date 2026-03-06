import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { Link, Outlet } from "react-router-dom";


function Settings() {
    let id=String(prompt("enetr id : "))
  return (
    
    <>

      <Header />
     
      <hr />
      <h1>Settings</h1>
      <div  style={{display:"flex",justifyContent:"space-evenly"}}>
        
        <Link to={`/settings/profile/${id}`}>Profile</Link>
        <Link to={"/settings/orders"}>Orders</Link>
        <Outlet />
      </div>

      <hr />
      <Footer />
    </>
  );
}

export default Settings;
