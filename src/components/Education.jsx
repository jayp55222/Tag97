import React from "react";
import { LiaCertificateSolid } from "react-icons/lia";
const Education = () => {
  return (
    <>
      {/* education */}
      <section className="relative py-16 z-10 bg-[url(images/backgrounds/education-bg.png)]">
        <div className="max-w-7xl mx-auto px-4 relative ">
          {/* Title */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-6xl font-bold font-BwNistaInt">Education</h2>
          </div>

          {/* Education Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Item 1 */}
            <div className="flex justify-center">
              <div className="mr-6">
                <LiaCertificateSolid
                  className="text-gray-400 text-3xl bg-white shadow rounded-full p-3 inline-block"
                  size={80}
                />
              </div>
              <div>
                <p className="text-gray-800 mb-1 font-roboto">2006</p>
                <h4 className="text-xl font-base font-playfair">Masters in UX Design</h4>
                <p className="text-gray-500">
                  Massachusetts Institute of Technology
                </p>
              </div>
            </div>

            {/* Item 2 */}
            <div className="flex justify-center">
              <div className="mr-6">
                <LiaCertificateSolid
                  className="text-gray-400 text-3xl bg-white shadow rounded-full p-3 inline-block"
                  size={80}
                />
              </div>
              <div>
                <p className="text-gray-800 mb-1 font-roboto">2004</p>
                <h4 className="text-xl font-base font-playfair">Honours in Fine Arts</h4>
                <p className="text-gray-500">Harvard University</p>
              </div>
            </div>

            {/* Item 3 */}
            <div className="flex justify-center">
              <div className="mr-6">
                <LiaCertificateSolid
                  className="text-gray-400 text-3xl bg-white shadow rounded-full p-3 inline-block"
                  size={80}
                />
              </div>
              <div>
                <p className="text-gray-800 mb-1 font-roboto">2000</p>
                <h4 className="text-xl font-base font-playfair">
                  Higher Secondary Certificate
                </h4>
                <p className="text-gray-500">Cardiff School</p>
              </div>
            </div>

            {/* Item 4 */}
            <div className="flex justify-center">
              <div className="mr-6">
                <LiaCertificateSolid
                  className="text-gray-400 text-3xl bg-white shadow rounded-full p-3 inline-block"
                  size={80}
                />
              </div>
              <div>
                <p className="text-gray-800 mb-1 font-roboto">1998</p>
                <h4 className="text-xl font-base font-playfair">
                  Secondary School Certificate
                </h4>
                <p className="text-gray-500">Cardiff School</p>
              </div>
            </div>
          </div>
        </div>

        {/* Background Image */}
        <img
          src="images/backgrounds/education-bg.png"
          alt="bg"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
      </section>

      {/* /education */}
    </>
  );
};

export default Education;
