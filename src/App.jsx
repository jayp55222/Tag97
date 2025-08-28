import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Testimonial from "./components/Testimonial";
import Client_logo_slider from "./components/Client_logo_slider";
import Blog from "./components/Blog";
import Footer from "./components/Footer";
import Contact from "./components/Contact";

const App = () => {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Services />
      <Portfolio />
      <Testimonial />
      <Client_logo_slider />
      <Blog />
      <Contact />
      <Footer />
    </>
  );
};

export default App;
