import About from "./pages/About/About.jsx";
import LandingPage from "./pages/LandingPage/LandingPage.jsx";

import { Routes, Route } from "react-router-dom";
import Settings from "./pages/Settings/Settings.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import Orders from "./pages/Settings/Orders/Orders.jsx";

  import Profile from "./pages/Settings/Profile/Profile.jsx";
import Parent from "./props/Parent.jsx";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage/>} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/settings" element={<Settings />} >
            <Route path="profile/:id" element={<Profile/>}/>
            <Route path="orders" element={<Orders/>}/>
        </Route>
      </Routes>
    </>
  );
}

export default App;
