import React from "react";
import { BiSolidCookie } from "react-icons/bi";
import { SlVector } from "react-icons/sl";
import { AiOutlineInteraction } from "react-icons/ai";
const Services = () => {
  return (
    <>
      {/* services */}
      <section className="flex justify-center py-20">
        {/* max-w-7xl */}
        <div className="max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-6xl font-bold font-BwNistaInt">Services</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* UI Design */}
            <div className="bg-white shadow-md  hover:shadow-xl transition h-80 p-8 text-center">
              <BiSolidCookie className="text-5xl text-gray-700 mb-5 inline-block" />
              <h4 className="text-xl font-base mb-4 font-playfair">UI Design</h4>
              <p className="text-gray-600 font-roboto">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            {/* UX Design (active) */}
            <div className="bg-[#41228E] text-white shadow-md  hover:shadow-xl transition p-8 text-center">
              <SlVector className="text-5xl mb-5 inline-block" />
              <h4 className="text-xl font-base mb-4 font-playfair">UX Design</h4>
              <p className="font-roboto">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            {/* Interaction Design */}
            <div className="bg-white shadow-md  hover:shadow-xl transition p-8 text-center">
              <AiOutlineInteraction className="text-5xl text-gray-700 mb-5 inline-block" />
              <h4 className="text-xl font-base mb-4 font-playfair">Interaction Design</h4>
              <p className="text-gray-600 font-roboto">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* /services */}
    </>
  );
};

export default Services;
