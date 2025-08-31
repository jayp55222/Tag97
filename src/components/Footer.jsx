import React from "react";

const Footer = () => {
  return (
    <>
      {/* footer */}
      <footer className="bg-black">
        <div className="py-16">
          <div className="mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left md:mx-28">
              {/* Email */}
              <div>
                <h5 className="text-gray-500 text-lg font-semibold mb-2 font-playfair">
                  Email
                </h5>
                <p className="text-white text-lg font-playfair">steve.fruits@email.com</p>
              </div>

              {/* Phone */}
              <div>
                <h5 className="text-gray-500 text-lg font-semibold mb-2 font-playfair">
                  Phone
                </h5>
                <p className="text-white text-lg font-playfair">+880 2544 658 256</p>
              </div>

              {/* Address */}
              <div>
                <h5 className="text-gray-500 text-lg font-semibold mb-2 font-playfair">
                  Address
                </h5>
                <p className="text-white text-lg font-playfair">
                  125/A, CA Commercial Area, California, USA
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-800 text-center py-6 font-roboto">
          <p className="text-gray-400 text-sm">
            Copyright © a theme by{" "}
            <a
              href="themefisher.html"
              className="text-blue-500 hover:underline"
            >
              themefisher.com
            </a>
          </p>
        </div>
      </footer>

      {/* /footer */}
    </>
  );
};

export default Footer;
