import React from "react";

const Skills = () => {
  return (
    <>
      {/* skills */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto flex flex-col justify-center px-4">
          <div className="flex flex-wrap -mx-4">
            {/* Section Title */}
            <div className="w-full text-center mb-8">
              <h2 className="text-3xl sm:text-6xl font-bold font-BwNistaInt">Skills</h2>
            </div>

            {/* Skill 1 */}
            <div className="w-full sm:w-1/2 lg:w-1/4 px-4 mb-6 lg:mb-0">
              <div className="shadow-lg rounded-lg text-center overflow-hidden">
                <div
                  className="relative rounded-t-lg h-32 flex items-center justify-center"
                  style={{ backgroundColor: "#fdb157" }}
                >
                  <div className="wave w-full h-full" data-progress="90%" />
                </div>
                <div className="bg-white py-4">
                  <h4 className="text-lg font-base font-playfair">Web Design (90%)</h4>
                </div>
              </div>
            </div>

            {/* Skill 2 */}
            <div className="w-full sm:w-1/2 lg:w-1/4 px-4 mb-6 lg:mb-0">
              <div className="shadow-lg rounded-lg text-center overflow-hidden">
                <div
                  className="relative rounded-t-lg h-32 flex items-center justify-center"
                  style={{ backgroundColor: "#9473e6" }}
                >
                  <div className="wave w-full h-full" data-progress="60%" />
                </div>
                <div className="bg-white py-4">
                  <h4 className="text-lg font-base font-playfair">Logo Design (60%)</h4>
                </div>
              </div>
            </div>

            {/* Skill 3 */}
            <div className="w-full sm:w-1/2 lg:w-1/4 px-4 mb-6 lg:mb-0">
              <div className="shadow-lg rounded-lg text-center overflow-hidden">
                <div
                  className="relative rounded-t-lg h-32 flex items-center justify-center"
                  style={{ backgroundColor: "#bdecf6" }}
                >
                  <div className="wave w-full h-full" data-progress="80%" />
                </div>
                <div className="bg-white py-4">
                  <h4 className="text-lg font-base font-playfair">After Effects (80%)</h4>
                </div>
              </div>
            </div>

            {/* Skill 4 */}
            <div className="w-full sm:w-1/2 lg:w-1/4 px-4 mb-6 lg:mb-0">
              <div className="shadow-lg rounded-lg text-center overflow-hidden">
                <div
                  className="relative rounded-t-lg h-32 flex items-center justify-center"
                  style={{ backgroundColor: "#ffbcaa" }}
                >
                  <div className="wave w-full h-full" data-progress="70%" />
                </div>
                <div className="bg-white py-4">
                  <h4 className="text-lg font-base font-playfair">Web App (70%)</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* /skills */}
    </>
  );
};

export default Skills;
