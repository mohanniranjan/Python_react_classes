import React, { Suspense, lazy } from "react";
// import About from "./pages/About/About.jsx";
// import LandingPage from "./pages/LandingPage/LandingPage.jsx";
const LandingPage = lazy(() => import("./pages/LandingPage/LandingPage.jsx"));
const About = lazy(() => import("./pages/About/About.jsx"));
import { Routes, Route } from "react-router-dom";
// import Settings from "./pages/Settings/Settings.jsx";
const Settings = lazy(() => import("./pages/Settings/Settings.jsx"));
// import Contact from "./pages/Contact/Contact.jsx";
const Contact = lazy(() => import("./pages/Contact/Contact.jsx"));

import Orders from "./pages/Settings/orders/Orders.jsx";
import Profile from "./pages/Settings/profile/profile.jsx";

import Parent from "./props/Parent.jsx";
import Form from "./components/Form.jsx";
import Cart from "./components/Cart.jsx";

function App() {
  return (
    <>
      <Suspense>
        <Routes>
          <Route path="/register" element={<Form />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/settings" element={<Settings />}>
            <Route path="profile/:id" element={<Profile />} />
            <Route path="orders" element={<Orders />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
