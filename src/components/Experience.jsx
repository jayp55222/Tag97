import React from "react";

const Experience = () => {
  return (
    <>
      {/* experience */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          {/* Title */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-6xl font-bold font-BwNistaInt">Experience</h2>
          </div>

          {/* Experience Grid */}
          <div className="flex flex-wrap justify-center">
            {/* Item 1 */}
            <div className="w-full md:w-1/3 text-center">
              <img
                src="images/experience/icon-1.png"
                alt="icon"
                className="mx-auto mb-4"
              />
              <p className="text-gray-600 font-roboto">Jan 2007 - Feb 2009</p>
              <h4 className="text-xl font-base font-playfair">Junior UX Designer</h4>
              <h6 className="text-gray-500">WEBEX</h6>
            </div>

            {/* Item 2 */}
            <div className="w-full md:w-1/3 text-center">
              <img
                src="images/experience/icon-2.png"
                alt="icon"
                className="mx-auto mb-4"
              />
              <p className="text-gray-600 font-roboto">Mar 2009 - Aug 2014</p>
              <h4 className="text-xl font-base font-playfair">UX &amp; UI Designer</h4>
              <h6 className="text-gray-500">AUGMEDIX</h6>
            </div>

            {/* Item 3 */}
            <div className="w-full md:w-1/3 text-center">
              <img
                src="images/experience/icon-3.png"
                alt="icon"
                className="mx-auto mb-4"
              />
              <p className="text-gray-600 font-roboto">Sep 2014 - Present</p>
              <h4 className="text-xl font-base font-playfair">Senior UI Designer</h4>
              <h6 className="text-gray-500">THEMEFISHER</h6>
            </div>
          </div>
        </div>
      </section>

      {/* ./experience */}
    </>
  );
};

export default Experience;
