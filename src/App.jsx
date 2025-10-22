import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Profile from "./Pages/Profile";
import ContactUs from "./Pages/ContactUs";
import AboutMe from "./Pages/AboutMe";
import NotFound from "./Pages/NotFound";
import "./styles/profile.css";

function App() {
  return (
    <Router>
      <div className="app">
        <Navigation />
        <Routes>
          <Route path="/" element={<Profile />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/about" element={<AboutMe />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
