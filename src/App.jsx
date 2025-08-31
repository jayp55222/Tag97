import React from "react";
import { Route, Routes } from "react-router";
import Nav_Home from "./Navbar_Link_Components/Nav_Home";
import Nav_About from "./Navbar_Link_Components/Nav_About";
import Nav_Blog from "./Navbar_Link_Components/Nav_Blog";
import Nav_Portfolio from "./Navbar_Link_Components/Nav_Portfolio";
import Nav_Contact from "./Navbar_Link_Components/Nav_Contact";
import Header from "./components/Common/Header";

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Nav_Home />} />
        <Route path="/about" element={<Nav_About />} />
        <Route path="/blog" element={<Nav_Blog />} />
        <Route path="/portfolio" element={<Nav_Portfolio />} />
        <Route path="/contact" element={<Nav_Contact />} />
      </Routes>
    </>
  );
};

export default App;
