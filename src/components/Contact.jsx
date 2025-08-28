import React from "react";

const Contact = () => {
  return (
    <>
      {/* contact */}
      <section className="py-16 bg-[url(images/backgrounds/bg-dots.png)]  bg-cover bg-center">
        <div className="max-w-7xl mx-auto px-4">
          {/* Section Title */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-6xl font-bold font-BwNistaInt">Contact Info</h2>
          </div>

          {/* Contact Form Box */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl text-center p-8 shadow-lg">
              <h4 className="text-xl font-semibold mb-8 font-playfair">Contact Form</h4>

              <form
                action="#"
                className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left"
              >
                {/* Name */}
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Full Name"
                  className="border-b border-gray-300 focus:border-blue-500 outline-none py-2 placeholder-gray-500 font-roboto"
                />

                {/* Email */}
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email Address"
                  className="border-b border-gray-300 focus:border-blue-500 outline-none py-2 placeholder-gray-500 font-roboto"
                />

                {/* Message */}
                <textarea
                  name="message"
                  id="message"
                  placeholder="Type Message Here"
                  className="md:col-span-2 border-b border-gray-300 focus:border-blue-500 outline-none py-2 placeholder-gray-500 font-roboto"
                  rows="4"
                ></textarea>

                {/* Button */}
                <div className="md:col-span-2 flex justify-center">
                  <button className="w-1/3 min-w-[60px] bg-[#41228E] hover:bg-[#4c29a4] text-white py-2 rounded-lg transition font-playfair">
                    Send
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* /contact */}
    </>
  );
};

export default Contact;
