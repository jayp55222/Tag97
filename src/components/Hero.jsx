import React from "react";
import { ImFacebook } from "react-icons/im";

import { IoLogoInstagram } from "react-icons/io5";
import { FaDribbble } from "react-icons/fa";
import { RiTwitterLine } from "react-icons/ri";

const Hero = () => {
  return (
    <>
      {/* hero area */}
      <section className="relative z-10 bg-[#41228e] py-[300px] md:py-[250px] lg:py-[300px] px-4 overflow-hidden">
        {/* Container */}
        <div className="container mx-auto">
          <div className="flex sm:ml-24 md:ml-28 justify-start">
            <div className="max-w-6xl text-start">
              <h1 className="text-white font-bold font-[BwNistaInt-xBd] text-5xl md:text-7xl leading-tight relative z-10">
                Hi! I’m <br /> Christoher <br /> UX designer
              </h1>
            </div>
          </div>
        </div>

        {/* Background Layer */}
        <div className="absolute bottom-0 left-0 w-full">
          <img
            className="w-full"
            src="images/illustrations/leaf-bg.png"
            alt="bg-shape"
          />
        </div>

        {/* Layers */}
        <div className="absolute top-[190px] left-[-250px]">
          <img src="images/illustrations/dots-cyan.png" alt="bg-shape" />
        </div>
        <div className="absolute top-[200px] left-[40%] hidden md:block">
          <img src="images/illustrations/leaf-orange.png" alt="bg-shape" />
        </div>
        <div className="absolute top-[200px] right-[40%] hidden sm:block">
          <img src="images/illustrations/dots-orange.png" alt="bg-shape" />
        </div>
        <div className="absolute top-[100px] right-[-150px]">
          <img src="images/illustrations/leaf-yellow.png" alt="bg-shape" />
        </div>

        <div className="absolute bottom-[-20px] left-[10%] hidden sm:block">
          <img src="images/illustrations/leaf-cyan.png" alt="bg-shape" />
        </div>

        <div className="absolute bottom-[100px] left-[20%] hidden sm:block">
          <img
            src="images/illustrations/dots-group-orange.png"
            alt="bg-shape"
          />
        </div>

        <div className="absolute bottom-[160px] right-[45%] hidden sm:block">
          <img src="images/illustrations/leaf-pink-round.png" alt="bg-shape" />
        </div>

        <div className="absolute bottom-[100px] right-[0px]">
          <img src="images/illustrations/leaf-cyan-2.png" alt="bg-shape" />
        </div>

        {/* Social Icons */}
        <ul className="absolute left-5 top-1/2 -translate-y-1/2 space-y-3 ml-10 hidden sm:block">
          <li>
            <a href="#" className="text-white text-xl">
              <ImFacebook />
            </a>
          </li>
          <li>
            <a href="#" className="text-white text-xl">
              <IoLogoInstagram />
            </a>
          </li>
          <li>
            <a href="#" className="text-white text-xl">
              <FaDribbble />
            </a>
          </li>
          <li>
            <a href="#" className="text-white text-xl">
              <RiTwitterLine />
            </a>
          </li>
        </ul>
      </section>
      {/* /hero area */}
    </>
  );
};

export default Hero;
