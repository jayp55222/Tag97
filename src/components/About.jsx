import React from "react";

const About = () => {
  return (
    <>
      {/* about */}
      <section className="py-20 flex justify-center">
        <div className="max-w-7xl">
          <div className="lg:w-10/12 mx-auto text-center">
            <p className="font-secondary paragraph-lg text-dark text-lg mb-5 leading-relaxed sm:text-2xl font-playfair">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur.
            </p>
            <a
              href="about.html"
              className="btn btn-transparent text-[#41228E] font-bold px-11 py-6 font-playfair text-2xl"
            >
              know more
            </a>
          </div>
        </div>
      </section>
      {/* /about */}
    </>
  );
};

export default About;
