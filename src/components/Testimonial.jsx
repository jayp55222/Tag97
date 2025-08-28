import React, { useState } from "react";

const testimonials = [
  {
    id: 1,
    text: `Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
    eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
    enim ad minim veniam, quis nostrud exercitation ullamco laboris
    nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
    reprehenderit in voluptate velit esse cillum dolore eu fugiat
    nulla pariatur.`,
    img: "images/testimonial/client-1.png",
    name: "Jesica Gomez",
    role: "CEO, Funder",
  },
  {
    id: 2,
    text: `Sed ut perspiciatis unde omnis iste natus error sit voluptatem
    accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
    quae ab illo inventore veritatis et quasi architecto beatae vitae
    dicta sunt explicabo.`,
    img: "images/testimonial/client-1.png",
    name: "John Carter",
    role: "CTO, Startup",
  },
  {
    id: 3,
    text: `At vero eos et accusamus et iusto odio dignissimos ducimus qui
    blanditiis praesentium voluptatum deleniti atque corrupti quos
    dolores et quas molestias excepturi sint occaecati cupiditate non
    provident.`,
    img: "images/testimonial/client-1.png",
    name: "Emily Johnson",
    role: "Designer",
  },
];

function Testimonial() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <>
      {/* testimonial */}
      <section className="relative bg-[url(images/backgrounds/map.png)] bg-[#41228E] py-16 overflow-show">
        <div className="max-w-7xl mx-auto px-4">
          {/* Section Title */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-6xl font-bold text-white font-BwNistaInt">
              Testimonials
            </h2>
          </div>

          {/* Testimonial Slider */}
          <div className="max-w-4xl mx-auto relative min-h-[350px] overflow-hidden">
            {testimonials.map((item, index) => (
              <div
                key={item.id}
                className={`absolute inset-0 transition-all duration-700 ease-in-out text-center px-4
                  ${
                    index === activeIndex
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-95"
                  }
                `}
              >
                <i className="text-white text-3xl sm:text-4xl mb-4 inline-block">
                  ❝
                </i>
                <p className="text-white mb-6 leading-relaxed text-lg font-roboto">
                  {item.text}
                </p>
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-full mb-4 object-cover"
                />
                <h4 className="text-white font-base font-playfair text-lg sm:text-xl">
                  {item.name}
                </h4>
                <h6 className="text-gray-200 text-sm sm:text-base">
                  {item.role}
                </h6>
              </div>
            ))}
          </div>

          {/* Slider Dots */}
          <div className="flex justify-center mt-8 space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition ${
                  activeIndex === index ? "bg-white" : "bg-gray-400"
                }`}
              ></button>
            ))}
          </div>
        </div>

        {/* Background Shapes (safe for overflow) */}
        <img
          src="images/backgrounds/map.png"
          alt="map"
          className="absolute top-0 left-0 max-w-full h-auto opacity-20 pointer-events-none"
        />
        <img
          src="images/illustrations/dots-group-v.png"
          alt="shape"
          className="absolute -top-10 right-9 max-w-[90px] sm:max-w-[120px] opacity-50 pointer-events-none"
        />
        <img
          src="images/illustrations/leaf-orange.png"
          alt="shape"
          className="absolute bottom-10 left-4 sm:left-10 max-w-[60px] sm:max-w-[80px] pointer-events-none"
        />
        <img
          src="images/illustrations/dots-group-sm.png"
          alt="shape"
          className="absolute bottom-20 right-4 sm:right-10 max-w-[70px] sm:max-w-[90px] opacity-60 pointer-events-none"
        />
        <img
          src="images/illustrations/leaf-pink-round.png"
          alt="shape"
          className="absolute top-1/2 left-0 max-w-[50px] sm:max-w-[70px] pointer-events-none"
        />
        <img
          src="images/illustrations/leaf-cyan.png"
          alt="shape"
          className="absolute -bottom-4 right-1/4 max-w-[60px] sm:max-w-[80px] pointer-events-none"
        />
      </section>
      {/* /testimonial */}
    </>
  );
}

export default Testimonial;
