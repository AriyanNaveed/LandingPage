const Navbar = () => {
  const toggleMobileMenu = () => {
    const mobileMenu = document.getElementById("mobileMenu");
    if (mobileMenu.classList.contains("hidden")) {
      mobileMenu.classList.remove("hidden");
    } else {
      mobileMenu.classList.add("hidden");
    }
  };
  return (
    <header className="fixed left-4 right-4 top-2 bg-black/30 backdrop-blur-md shadow-lg flex justify-between items-center py-4 lg:px-20 rounded-2xl">
      <h1 className="text-3xl md:text-3xl lg:text-3xl font-light text-gray-300 m-0">
        Wrapify<span className="text-purple-400">Solutions</span>
      </h1>
      <nav className="hidden md:flex items-center   lg:gap-10 md-gap-4 sm:gap-4">
        <a className="text-gray-300 hover:text-purple-400 transition-colors">
          Home
        </a>

        <a className="text-gray-300 hover:text-purple-400 transition-colors">
          About
        </a>

        <a className="text-gray-300 hover:text-purple-400 transition-colors">
          Services
        </a>

        <a className="text-gray-300 hover:text-purple-400 transition-colors">
          Projects
        </a>

        <a className="text-gray-300 hover:text-purple-400 transition-colors">
          Contact
        </a>
      </nav>
      <button className="hidden md:block bg-linear-to-r from-purple-500 to-cyan-500 text-white py-2 px-5 rounded-full font-medium transition-all duration-500 hover:from-purple-400 hover:to-cyan-400 hover:shadow-[0_0_20px_rgba(167,139,250,0.5)]">
        Get in touch
      </button>

      <button
        onClick={toggleMobileMenu}
        className="md:hidden p-2 text-3xl text-white z-50"
      >
        ☰
      </button>
      <div
        id="mobileMenu"
        className="hidden fixed top-16 bottom-0 right-0 left-0 p-5 md:hidden bg-neutral-900/80 backdrop-blur-md z-40"
      >
        <nav className="flex flex-col gap-6 items-center">
          <a
            className="text-base tracking-wider transition-colors text-gray-300 hover:text-gray-300 z-50"
            href="#"
          >
            Home
          </a>
          <a
            className="text-base tracking-wider transition-colors text-gray-300 hover:text-gray-300 z-50"
            href="#"
          >
            About
          </a>
          <a
            className="text-base tracking-wider transition-colors text-gray-300 hover:text-gray-300 z-50"
            href="#"
          >
            Services
          </a>
          <a
            className="text-base tracking-wider transition-colors text-gray-300 hover:text-gray-300 z-50"
            href="#"
          >
            Projects
          </a>
          <a
            className="text-base tracking-wider transition-colors text-gray-300 hover:text-gray-300 z-50"
            href="#"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
};
export default Navbar;
