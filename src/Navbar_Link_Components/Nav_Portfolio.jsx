import React from "react";
import MyClient from "../components/Common/MyClient";
import Contact from "../components/Contact";
import Hero from "../components/Common/Hero";

const Nav_Portfolio = () => {
  return (
    <>
    <Hero heading={"Porfolio"}/>
      <>
        <section className="py-16">
          <div className="container mx-auto px-4">
            {/* Filter Buttons */}
            <div className="flex justify-center mb-10 space-x-4 font-playfair">
              <button className="px-4 py-2 text-sm font-medium rounded-lg bg-[#3B1C85]  text-white hover:bg-[#3B1C85] transition">
                All
              </button>
              <button className="px-4 py-2 text-sm font-medium rounded-lg bg-[#3B1C85] text-white hover:bg-[#3B1C85] transition">
                UI/UX Design
              </button>
              <button className="px-4 py-2 text-sm font-medium rounded-lg bg-[#3B1C85] text-white hover:bg-[#3B1C85] transition">
                Branding
              </button>
              <button className="px-4 py-2 text-sm font-medium rounded-lg bg-[#3B1C85] text-white hover:bg-[#3B1C85] transition">
                Illustration
              </button>
            </div>

            {/* Portfolio Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Item 1 */}
              <div className="relative group rounded-lg overflow-hidden shadow-lg">
                <img
                  src="images/portfolio/item-1.png"
                  alt="portfolio"
                  className="w-full h-64 object-cover"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <a
                    href="project-single.html"
                    className="px-4 py-2 bg-white text-gray-800 text-sm font-medium rounded shadow"
                  >
                    View Project
                  </a>
                </div>
              </div>

              {/* Item 2 */}
              <div className="relative group rounded-lg overflow-hidden shadow-lg">
                <img
                  src="images/portfolio/item-2.png"
                  alt="portfolio"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <a
                    href="project-single.html"
                    className="px-4 py-2 bg-white text-gray-800 text-sm font-medium rounded shadow"
                  >
                    View Project
                  </a>
                </div>
              </div>

              {/* Item 3 */}
              <div className="relative group rounded-lg overflow-hidden shadow-lg">
                <img
                  src="images/portfolio/item-3.png"
                  alt="portfolio"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <a
                    href="project-single.html"
                    className="px-4 py-2 bg-white text-gray-800 text-sm font-medium rounded shadow"
                  >
                    View Project
                  </a>
                </div>
              </div>

              {/* Item 4 */}
              <div className="relative group rounded-lg overflow-hidden shadow-lg">
                <img
                  src="images/portfolio/item-6.png"
                  alt="portfolio"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <a
                    href="project-single.html"
                    className="px-4 py-2 bg-white text-gray-800 text-sm font-medium rounded shadow"
                  >
                    View Project
                  </a>
                </div>
              </div>

              {/* Item 5 */}
              <div className="relative group rounded-lg overflow-hidden shadow-lg">
                <img
                  src="images/portfolio/item-8.png"
                  alt="portfolio"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <a
                    href="project-single.html"
                    className="px-4 py-2 bg-white text-gray-800 text-sm font-medium rounded shadow"
                  >
                    View Project
                  </a>
                </div>
              </div>

              {/* Item 6 */}
              <div className="relative group rounded-lg overflow-hidden shadow-lg">
                <img
                  src="images/portfolio/item-5.png"
                  alt="portfolio"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <a
                    href="project-single.html"
                    className="px-4 py-2 bg-white text-gray-800 text-sm font-medium rounded shadow"
                  >
                    View Project
                  </a>
                </div>
              </div>

              {/* Item 7 */}
              <div className="relative group rounded-lg overflow-hidden shadow-lg">
                <img
                  src="images/portfolio/item-1.png"
                  alt="portfolio"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <a
                    href="project-single.html"
                    className="px-4 py-2 bg-white text-gray-800 text-sm font-medium rounded shadow"
                  >
                    View Project
                  </a>
                </div>
              </div>

              {/* Item 8 */}
              <div className="relative group rounded-lg overflow-hidden shadow-lg">
                <img
                  src="images/portfolio/item-3.png"
                  alt="portfolio"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <a
                    href="project-single.html"
                    className="px-4 py-2 bg-white text-gray-800 text-sm font-medium rounded shadow"
                  >
                    View Project
                  </a>
                </div>
              </div>

              {/* Item 9 */}
              <div className="relative group rounded-lg overflow-hidden shadow-lg">
                <img
                  src="images/portfolio/item-7.png"
                  alt="portfolio"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <a
                    href="project-single.html"
                    className="px-4 py-2 bg-white text-gray-800 text-sm font-medium rounded shadow"
                  >
                    View Project
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
      <MyClient />
      <Contact />
    </>
  );
};

export default Nav_Portfolio;
