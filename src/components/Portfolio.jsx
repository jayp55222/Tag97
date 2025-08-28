import React from "react";

const Portfolio = () => {
  return (
    <>
      {/* portfolio */}
      <section className="py-16 ">
        <div className="max-w-7xl mx-auto px-4">
          {/* Section Title */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-6xl font-bold font-BwNistaInt">Portfolio</h2>
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Item 1 (Milk bottles - spans 2 rows) */}
            <div className="relative group row-span-2">
              <img
                src="images/portfolio/item-1.png"
                alt="portfolio-image"
                className="w-full h-auto object-cover transition-transform duration-500 ease-in-out transform group-hover:scale-95"
              />
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <a
                  href="project-single.html"
                  className="bg-white text-gray-800 px-4 py-2 text-lg rounded shadow font-playfair font-semibold"
                >
                  view project
                </a>
              </div>
            </div>

            {/* Item 2 */}
            <div className="relative h-80 group">
              <img
                src="images/portfolio/item-2.png"
                alt="portfolio-image"
                className="w-full h-auto object-cover transition-transform duration-500 ease-in-out transform group-hover:scale-95"
              />
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <a
                  href="project-single.html"
                  className="bg-white text-gray-800 px-4 py-2 text-lg rounded shadow font-playfair font-semibold"
                >
                  view project
                </a>
              </div>
            </div>

            {/* Item 3 */}
            <div className="relative h-80 group">
              <img
                src="images/portfolio/item-3.png"
                alt="portfolio-image"
                className="w-full h-auto object-cover transition-transform duration-500 ease-in-out transform group-hover:scale-95"
              />
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <a
                  href="project-single.html"
                  className="bg-white text-gray-800 px-4 py-2 text-lg rounded shadow font-playfair font-semibold"
                >
                  view project
                </a>
              </div>
            </div>

            {/* Item 4 (Controller) */}
            <div className="relative group">
              <img
                src="images/portfolio/item-4.png"
                alt="portfolio-image"
                className="w-full h-auto object-cover transition-transform duration-500 ease-in-out transform group-hover:scale-95"
              />
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <a
                  href="project-single.html"
                  className="bg-white text-gray-800 px-4 py-2 text-lg rounded shadow font-playfair font-semibold"
                >
                  view project
                </a>
              </div>
            </div>

            {/* Item 5 (Skateboard) */}
            <div className="relative group">
              <img
                src="images/portfolio/item-5.png"
                alt="portfolio-image"
                className="w-full h-auto object-cover transition-transform duration-500 ease-in-out transform group-hover:scale-95"
              />
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <a
                  href="project-single.html"
                  className="bg-white text-gray-800 px-4 py-2 text-lg rounded shadow font-playfair font-semibold"
                >
                  view project
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* /portfolio */}
    </>
  );
};

export default Portfolio;
