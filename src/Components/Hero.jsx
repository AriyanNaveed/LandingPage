import React from "react";

const Manager = () => {
  return (
    <>
      <div className="fixed top-0 left-0 z-[-2] h-full w-full bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />

      <div className="overflow-y-hidden h-dvh sm:overflow-visible sm:h-auto">
        <section className="flex flex-col lg:flex-row items-center justify-center min-h-dvh px-6 lg:px-20 text-white gap-6 sm:gap-8 lg:gap-20 mt-0 sm:mt-16 lg:mt-0">
          <div className="lg:w-1/2 text-center lg:text-left space-y-5 sm:space-y-6">
            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold leading-tight">
              We Wrap Ideas into <br />
              <span className="text-purple-400">
                Intelligent Digital Solutions
              </span>
            </h1>
            <p className="text-gray-300 text-sm sm:text-base md:text-lg max-w-md sm:max-w-lg mx-auto lg:mx-0">
              Welcome to
              <span className="text-purple-400 font-medium">
                Wrapify Solutions
              </span>
              , where creativity meets technology to craft seamless, scalable,
              and smart digital experiences.
            </p>
            <div className="flex gap-3 sm:gap-4 justify-center lg:justify-start">
              <button className="bg-linear-to-r from-purple-500 to-cyan-500 text-white font-medium py-2 px-5 rounded-full hover:from-purple-400 hover:to-cyan-400 transition-all duration-300">
                Services
              </button>
              <button className="border border-purple-400 text-purple-400 font-medium py-2 px-5 rounded-full hover:bg-purple-400 hover:text-white transition-all duration-300">
                Contact
              </button>
            </div>
          </div>

          <div className="lg:w-1/2 flex justify-center mt-4 sm:mt-6 lg:mt-0">
            <img
              src="hero.png"
              alt="Hero"
              className="w-[70%] sm:w-[65%] md:w-[60%] lg:w-[80%] max-w-[500px] drop-shadow-[0_0_20px_rgba(167,139,250,0.3)]"
            />
          </div>
        </section>
      </div>
    </>
  );
};

export default Manager;
