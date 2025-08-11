// Navbar.tsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="p-4 z-50 relative">
      <div className="flex items-center justify-between mt-16 ">
        <h1 className="text-3xl text-white font-bold font-serif">Hepta</h1>

        {/* Toggle Button */}
        <button
          onClick={toggleMenu}
          className={`focus:outline-none z-50 ${
            menuOpen ? "fixed top-6 right-6" : ""
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            x="0px"
            y="0px"
            width="100"
            height="40"
            viewBox="0 0 50 50"
          >
            {menuOpen ? (
              <path d="M 7.71875 6.28125 L 6.28125 7.71875 L 23.5625 25 L 6.28125 42.28125 L 7.71875 43.71875 L 25 26.4375 L 42.28125 43.71875 L 43.71875 42.28125 L 26.4375 25 L 43.71875 7.71875 L 42.28125 6.28125 L 25 23.5625 Z" />
            ) : (
              <path
                d="M 0 9 L 0 11 L 50 11 L 50 9 Z M 0 24 L 0 26 L 50 26 L 50 24 Z M 0 39 L 0 41 L 50 41 L 50 39 Z"
                fill="white"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Full-Screen Menu */}
      {menuOpen && (
        <div className="fixed inset-0 bg-white text-black flex flex-col items-center justify-center space-y-8 z-40 transition-all duration-300 ease-in-out font-serif font-extrabold text-4xl leading-tight pt-20">
          <Link to="/" onClick={closeMenu} className=" text-teal-400">
            Home
          </Link>
          <Link
            to="/hotels"
            onClick={closeMenu}
            className=" hover:text-teal-400"
          >
            Hotels
          </Link>
          <Link
            to="/aboutus"
            onClick={closeMenu}
            className=" hover:text-teal-400"
          >
            About Us
          </Link>
          <Link
            to="/gallery"
            onClick={closeMenu}
            className=" hover:text-teal-400"
          >
            Gallery
          </Link>
          <Link to="/news" onClick={closeMenu} className=" hover:text-teal-400">
            News
          </Link>
          <Link
            to="/contact"
            onClick={closeMenu}
            className=" hover:text-teal-400"
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
