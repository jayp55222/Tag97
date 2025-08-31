import React from "react";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import MyClient from "../components/Common/MyClient";
import Hero from "../components/Common/Hero";

const Nav_Blog = () => {
  return (
    <>
      {" "}
      <Hero heading={"Blogs"} />
      {/* Blog Section */}
      <>
        <div className="mx-auto px-4 py-16 max-w-7xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8  mb-8">
            {/* Blog Card 1 */}
            <article className="bg-white shadow-md hover:shadow-xl transition">
              <img
                className="w-full h-56 object-cover"
                src="images/blog/post-3.jpg"
                alt="post-thumb"
              />
              <div className="p-6">
                <h4 className="text-2xl font-semibold mb-3">
                  <a
                    className="text-gray-900 hover:text-[#41228E] text-2xl font-normal font-playfair"
                    href="blog-single.html"
                  >
                    Amazon increase income 1.5 Million
                  </a>
                </h4>
                <p className="text-gray-600 mb-4 text-base font-roboto">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
                <a
                  href="blog-single.html"
                  className="inline-block font-playfair font-semibold text-sm bg-[#41228E] text-white px-4 py-2 rounded-lg hover:bg-[#41228E] transition"
                >
                  Read More
                </a>
              </div>
            </article>

            {/* Blog Card 2 */}
            <article className="bg-white shadow-md hover:shadow-xl transition">
              <img
                className="w-full h-56 object-cover"
                src="images/blog/post-4.jpg"
                alt="post-thumb"
              />
              <div className="p-6">
                <h4 className="text-2xl font-semibold mb-3">
                  <a
                    className="text-gray-900 hover:text-[#41228E] text-2xl font-normal font-playfair"
                    href="blog-single.html"
                  >
                    Amazon increase income 1.5 Million
                  </a>
                </h4>
                <p className="text-gray-600 mb-4 text-base font-roboto">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
                <a
                  href="blog-single.html"
                  className="inline-block font-playfair font-semibold text-sm bg-[#41228E] text-white px-4 py-2 rounded-lg hover:bg-[#4e2aaa] transition"
                >
                  Read More
                </a>
              </div>
            </article>

            {/* Blog Card 3 */}
            <article className="bg-white shadow-md hover:shadow-xl transition">
              <img
                className="w-full h-56 object-cover"
                src="images/blog/post-2.jpg"
                alt="post-thumb"
              />
              <div className="p-6">
                <h4 className="text-2xl font-semibold mb-3">
                  <a
                    className="text-gray-900 hover:text-[#41228E] text-2xl font-normal font-playfair"
                    href="blog-single.html"
                  >
                    Amazon increase income 1.5 Million
                  </a>
                </h4>
                <p className="text-gray-600 mb-4 text-base font-roboto">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
                <a
                  href="blog-single.html"
                  className="inline-block font-playfair font-semibold text-sm bg-[#41228E] text-white px-4 py-2 rounded-lg hover:bg-[#41228E] transition"
                >
                  Read More
                </a>
              </div>
            </article>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Blog Card 1 */}
            <article className="bg-white shadow-md hover:shadow-xl transition">
              <img
                className="w-full h-56 object-cover"
                src="images/blog/post-3.jpg"
                alt="post-thumb"
              />
              <div className="p-6">
                <h4 className="text-2xl font-semibold mb-3">
                  <a
                    className="text-gray-900 hover:text-[#41228E] text-2xl font-normal font-playfair"
                    href="blog-single.html"
                  >
                    Amazon increase income 1.5 Million
                  </a>
                </h4>
                <p className="text-gray-600 mb-4 text-base font-roboto">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
                <a
                  href="blog-single.html"
                  className="inline-block font-playfair font-semibold text-sm bg-[#41228E] text-white px-4 py-2 rounded-lg hover:bg-[#41228E] transition"
                >
                  Read More
                </a>
              </div>
            </article>

            {/* Blog Card 2 */}
            <article className="bg-white shadow-md hover:shadow-xl transition">
              <img
                className="w-full h-56 object-cover"
                src="images/blog/post-4.jpg"
                alt="post-thumb"
              />
              <div className="p-6">
                <h4 className="text-2xl font-semibold mb-3">
                  <a
                    className="text-gray-900 hover:text-[#41228E] text-2xl font-normal font-playfair"
                    href="blog-single.html"
                  >
                    Amazon increase income 1.5 Million
                  </a>
                </h4>
                <p className="text-gray-600 mb-4 text-base font-roboto">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
                <a
                  href="blog-single.html"
                  className="inline-block font-playfair font-semibold text-sm bg-[#41228E] text-white px-4 py-2 rounded-lg hover:bg-[#4e2aaa] transition"
                >
                  Read More
                </a>
              </div>
            </article>

            {/* Blog Card 3 */}
            <article className="bg-white shadow-md hover:shadow-xl transition">
              <img
                className="w-full h-56 object-cover"
                src="images/blog/post-2.jpg"
                alt="post-thumb"
              />
              <div className="p-6">
                <h4 className="text-2xl font-semibold mb-3">
                  <a
                    className="text-gray-900 hover:text-[#41228E] text-2xl font-normal font-playfair"
                    href="blog-single.html"
                  >
                    Amazon increase income 1.5 Million
                  </a>
                </h4>
                <p className="text-gray-600 mb-4 text-base font-roboto">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
                <a
                  href="blog-single.html"
                  className="inline-block font-playfair font-semibold text-sm bg-[#41228E] text-white px-4 py-2 rounded-lg hover:bg-[#41228E] transition"
                >
                  Read More
                </a>
              </div>
            </article>
          </div>
        </div>
      </>
      <MyClient />
      <Contact />
      <Footer />
    </>
  );
};

export default Nav_Blog;
