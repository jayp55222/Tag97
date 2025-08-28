import React, { useState } from "react";
import { FaGripLines } from "react-icons/fa6";




const Header = () => {
  const [isOpen, setIsOpen] = useState(false); // State to track navbar visibility
  const toggleNavbar = () => {
    setIsOpen(!isOpen); // Toggle navbar visibility
  };

  return (
    <>
      <header className="w-full flex flex-col sm:py-2 sm:px-8 lg:py-4 lg:px-24 fixed bg-[#41228E] items-center z-[15]">
        <nav className="flex font-BwNistaInt items-center justify-between bg-[#41228E] p-8 w-full">
          <a
            className="md:block"
            href="index-2.html"
          >
            <img src="images/logo.png" alt="Myself" />
          </a>
          <div className="hidden md:flex md:space-x-4 md:text-2xl">
            <a
              href="#"
              className="text-white font-semibold hover:text-gray-400"
            >
              HOME
            </a>
            <a
              href="#"
              className="text-white font-semibold hover:text-gray-400"
            >
              ABOUT
            </a>
            <a
              href="#"
              className="text-white font-semibold hover:text-gray-400"
            >
              BLOG
            </a>
            <a
              href="#"
              className="text-white font-semibold hover:text-gray-400"
            >
              PORTFOLIO
            </a>
            <a
              href="#"
              className="text-white font-semibold hover:text-gray-400"
            >
              CONTACT
            </a>
          </div>
          <button
            onClick={toggleNavbar}
            className="md:hidden bg-[#41228E] border-2 border-solid text-white p-2 rounded-md"
          >
            <FaGripLines />

          </button>
        </nav>
        {isOpen && (
          <ul className="flex flex-col md:flex-row md:ml-auto space-y-4 md:space-y-0 md:space-x-8 md:hidden">
            <li>
              <a
                href="index.html"
                className="text-white font-medium hover:text-blue-800"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="about.html"
                className="text-white hover:text-blue-800"
              >
                About
              </a>
            </li>
            <li>
              <a href="blog.html" className="text-white hover:text-blue-800">
                Blog
              </a>
            </li>
            <li>
              <a
                href="portfolio.html"
                className="text-white hover:text-blue-800"
              >
                Portfolio
              </a>
            </li>
            <li>
              <a
                href="contact.html"
                className="text-white hover:text-blue-800"
              >
                Contact
              </a>
            </li>
          </ul>
        )}
      </header>
    </>
  );
};

export default Header;
