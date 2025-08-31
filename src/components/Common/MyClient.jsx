import React from "react";
import Client_logo_slider from "./Client_logo_slider";

const MyClient = () => {
  return (
    <>
      <div className="">
        <section className="w-full bg-gray-100 py-20 flex flex-col items-center justify-center">
          <h1 className="font-BwNistaInt text-black text-4xl sm:text-6xl">My Cients</h1>
          <Client_logo_slider />
        </section>
      </div>
    </>
  );
};

export default MyClient;
