import React from "react";
import Header from "../components/Common/Header";
import MyClient from "../components/Common/MyClient";
import Contact from "../components/Contact";
import Hero from "../components/Common/Hero";

const Nav_About = () => {
  return (
    <>
       {/* page title */}
      <section className="relative h-screen bg-[#41228E] py-16 overflow-visible">
        <div className="container mx-auto">
          <div className="text-center">
            <h1 className="absolute text-white top-1/2 left-2/4 text-4xl md:text-6xl font-bold z-[1] font-BwNistaInt">
              About me
            </h1>
          </div>
        </div>
        {/* background shapes */}
        <img
          src="images/illustrations/page-title.png"
          alt="illustrations"
          className="absolute inset-0 w-full h-full object-cover opacity-90 rotate-180  "
        />
        <img
          src="images/illustrations/leaf-pink-round.png"
          alt="illustrations"
          className="absolute top-10 left-10 w-20 h-20"
        />
        <img
          alt="illustrations"
          className="absolute top-1/4 right-10 sm:w-36 md:w-48 h-auto"
          src="images/illustrations/dots-cyan.png"
        />

        <img
          src="images/illustrations/leaf-orange.png"
          alt="illustrations"
          className="absolute bottom-20 left-1/3 w-16 h-16 hidden sm:block"
        />
        <img
          src="images/illustrations/leaf-yellow.png"
          alt="illustrations"
          className="absolute -bottom-5 left-10 rotate-180 size-32 sm:size-60"
        />
        <img
          src="images/illustrations/dots-group-cyan.png"
          alt="illustrations"
          className="absolute left-1/2 right-1/3 w-24 h-24 hidden sm:block"
        />
        <img
          src="images/illustrations/leaf-cyan-lg.png"
          alt="illustrations"
          className="absolute bottom-0 right-0 w-32 h-32 hidden sm:block"
        />
      </section>
      {/* /page title */}

      {/* About */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="relative overflow-visible grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Text Content */}
          <div className="md:col-span-8 mt-10 space-y-6 text-gray-700 font-roboto">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident.
            </p>
            <p>
              Deserunt mollit anim id est laborum. Sed ut perspiciatis unde
              omnis iste natus error sit voluptatem accusantium doloremque
              laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore
              veritatis et quasi architecto beatae vitae dicta sunt explicabo.
              Nemo enim ipsam voluptatem quia.
            </p>
          </div>

          {/* Author Section */}
          <div className="w-4/5 md:col-span-4 text-center md:-mt-36">
            <div className="shadow-lg rounded-lg overflow-hidden mb-6 border-4 border-white">
              <img
                src="images/about/author.jpg"
                alt="author"
                className="w-full object-cover"
              />
            </div>
            <img
              src="images/about/signature.png"
              alt="signature"
              className="mx-auto mb-4 w-32"
            />
            <h4 className="text-xl font-semibold text-gray-800">
              Johnathan Smith
            </h4>
          </div>
        </div>
      </section>
      {/* About */}

      {/* Work Prosess */}
      <section className="flex justify-center py-16">
        <div className="max-w-7xl mx-auto px-4">
          {/* Title */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 font-BwNistaInt md:text-5xl">
              Work Process
            </h2>
          </div>

          {/* Process Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-items-center">
            {/* Step 1 */}
            <div className="text-center p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 bg-white">
              <img
                src="images/icons/plan.png"
                alt="icon"
                className="mx-auto mb-4 w-16 h-16"
              />
              <h4 className="text-xl font-semibold text-gray-800 mb-4 font-playfair">
                Research and Plan
              </h4>
              <p className="text-gray-600 text-sm font-roboto">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 bg-white">
              <img
                src="images/icons/design.png"
                alt="icon"
                className="mx-auto mb-4 w-16 h-16"
              />
              <h4 className="text-xl font-semibold text-gray-800 mb-4 font-playfair">
                Design and Develop
              </h4>
              <p className="text-gray-600 text-sm font-roboto">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 bg-white">
              <img
                src="images/icons/print.png"
                alt="icon"
                className="mx-auto mb-4 w-16 h-16"
              />
              <h4 className="text-xl font-semibold text-gray-800 mb-4 font-playfair">
                Deliver
              </h4>
              <p className="text-gray-600 text-sm font-roboto">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Work Prosess */}

      {/* Team */}
      <section
        className="bg-cover bg-center py-16"
        style={{ backgroundImage: "url('images/backgrounds/team-bg.png')" }}
      >
        <div className="max-w-7xl mx-auto px-4">
          {/* Title */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 font-BwNistaInt md:text-5xl">
              My Team
            </h2>
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {/* Member 1 */}
            <div className="bg-white rounded-2xl shadow-lg text-center overflow-hidden">
              <img
                src="images/team/member-1.png"
                alt="Team Member"
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h4 className="text-xl font-semibold text-gray-800 font-playfair">
                  Jack Schenziwe
                </h4>
                <p className="text-gray-500 font-playfair">Project Manager</p>
              </div>
            </div>

            {/* Member 2 */}
            <div className="bg-white rounded-2xl shadow-lg text-center overflow-hidden">
              <img
                src="images/team/member-2.png"
                alt="Team Member"
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h4 className="text-xl font-semibold text-gray-800 font-playfair">
                  Jack Schenziwe
                </h4>
                <p className="text-gray-500 font-playfair">Project Manager</p>
              </div>
            </div>

            {/* Member 3 */}
            <div className="bg-white rounded-2xl shadow-lg text-center overflow-hidden">
              <img
                src="images/team/member-3.png"
                alt="Team Member"
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h4 className="text-xl font-semibold text-gray-800 font-playfair">
                  Jack Schenziwe
                </h4>
                <p className="text-gray-500 font-playfair">Project Manager</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Team */}

      <MyClient />
      <Contact />
    </>
  );
};

export default Nav_About;
