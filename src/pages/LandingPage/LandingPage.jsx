import React from "react";
import Header from "../../components/Header.jsx";
import Footer from "../../components/Footer.jsx";
import Products from "../../components/Products.jsx";

function LandingPage() {
  return (
    <>
      <Header />
      <hr />
      <h1>LandingPage</h1>
      <Products/>
      <hr />
      <Footer />
    </>
  );
}

export default LandingPage;
