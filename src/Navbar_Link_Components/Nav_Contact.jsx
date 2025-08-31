import React from "react";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Hero from "../components/Common/Hero";

const Nav_Contact = () => {
  return (
    <>
      <Hero heading={"Contacts"}/>
      <Contact />
      <Footer />
    </>
  );
};

export default Nav_Contact;
