import React from 'react'

const Hero = ({heading}) => {
  return (
    <>
      {/* page title */}
      <section className="relative h-screen bg-[#41228E] py-16 overflow-visible">
        <div className="container mx-auto">
          <div className="text-center">
            <h1 className="absolute text-white top-1/2 left-2/4 text-4xl md:text-6xl font-bold z-[1] font-BwNistaInt">
              {heading}
            </h1>
          </div>
        </div>
        {/* background shapes */}
        <img
          src="images/illustrations/page-title.png"
          alt="illustrations"
          className="absolute inset-0 w-full h-full object-cover opacity-90"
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
          className="absolute -bottom-5 left-10 rotate-180 size-40"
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
    </>
  )
}

export default Hero
