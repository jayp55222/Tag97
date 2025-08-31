import React, { useState } from "react";
import { FaGripLines } from "react-icons/fa6";
import { Link } from "react-router";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false); // State to track navbar visibility
  const toggleNavbar = () => {
    setIsOpen(!isOpen); // Toggle navbar visibility
  };

  return (
    <>
      <header className=" w-full flex flex-col sm:py-2 sm:px-8 lg:py-4 lg:px-24 fixed bg-[#41228E] items-center z-[15]">
        <nav className="flex font-BwNistaInt items-center justify-between bg-[#41228E] p-8 w-full">
          <a className="md:block" href="index-2.html">
            <img src="images/logo.png" alt="Myself" />
          </a>
          <div className="hidden md:flex md:space-x-4 md:text-2xl">
            <Link
              to="/"
              className="text-white font-semibold hover:text-gray-400"
            >
              HOME
            </Link>
            <Link
              to="/about"
              className="text-white font-semibold hover:text-gray-400"
            >
              ABOUT
            </Link>
            <Link
              to="/blog"
              className="text-white font-semibold hover:text-gray-400"
            >
              BLOG
            </Link>
            <Link
              to="/portfolio"
              className="text-white font-semibold hover:text-gray-400"
            >
              PORTFOLIO
            </Link>
            <Link
              to="/contact"
              className="text-white font-semibold hover:text-gray-400"
            >
              CONTACT
            </Link>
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
              <Link
                to="/"
                className="text-white font-medium hover:text-blue-800"
              >
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-white hover:text-blue-800">
                About
              </Link>
            </li>
            <li>
              <Link to="/blog" className="text-white hover:text-blue-800">
                Blog
              </Link>
            </li>
            <li>
              <Link
                to="/portfolio"
                className="text-white hover:text-blue-800"
              >
                Portfolio
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-white hover:text-blue-800">
                Contact
              </Link>
            </li>
          </ul>
        )}
      </header>
    </>
  );
};

export default Header;
