import React from "react";

const Client_logo_slider = () => {
  return (
    <>
      {/* client logo slider */}

      {/*  */}
      <section className="pb-0 pt-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="overflow-hidden relative">
            {/* Track */}
            <div className="flex items-center animate-slide">
              {/* Logos */}
              {[...Array(2)].map((_, i) => (
                <div key={i} className="flex shrink-0">
                  <a href="#" className="block text-center p-4 outline-none">
                    <img
                      src="images/clients-logo/client-logo-1.png"
                      alt="client-logo"
                      className="w-auto h-12 object-contain"
                    />
                  </a>
                  <a href="#" className="block text-center p-4 outline-none">
                    <img
                      src="images/clients-logo/client-logo-2.png"
                      alt="client-logo"
                      className="w-auto h-12 object-contain"
                    />
                  </a>
                  <a href="#" className="block text-center p-4 outline-none">
                    <img
                      src="images/clients-logo/client-logo-3.png"
                      alt="client-logo"
                      className="w-auto h-12 object-contain"
                    />
                  </a>
                  <a href="#" className="block text-center p-4 outline-none">
                    <img
                      src="images/clients-logo/client-logo-4.png"
                      alt="client-logo"
                      className="w-auto h-12 object-contain"
                    />
                  </a>
                  <a href="#" className="block text-center p-4 outline-none">
                    <img
                      src="images/clients-logo/client-logo-5.png"
                      alt="client-logo"
                      className="w-auto h-12 object-contain"
                    />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* /client logo slider */}
    </>
  );
};

export default Client_logo_slider;
