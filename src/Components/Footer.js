import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { FaPaperPlane } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="relative z-10 bottom-0 w-full bg-[#1a1a1a] text-gray-300  shadow-inner">
      <div className="max-w-7xl mx-auto px-6 py-6 md:py-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Column 1: */}
        <div className="text-left text-base/10">
          <h3 className="text-white font-semibold mb-3 font-serif text-lg">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm text-[#ffffffb3]">
            <li>
              <a href="/" className="hover:text-white">
                About Us
              </a>
            </li>
            <li>
              <a href="/" className="hover:text-white">
                Terms & Conditions
              </a>
            </li>
            <li>
              <a href="/" className="hover:text-white">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="/" className="hover:text-white">
                Help
              </a>
            </li>
            <li>
              <a href="/" className="hover:text-white">
                Rooms
              </a>
            </li>
          </ul>
        </div>

        {/* Column 2: */}
        <div className="text-left text-base/10">
          <h3 className="text-white font-semibold mb-3 font-serif text-lg">
            Support
          </h3>
          <ul className="space-y-2 text-sm text-[#ffffffb3]">
            <li>
              <Link to="/" className="hover:text-accent">
                Our Location
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-accent">
                The Host
              </Link>
            </li>

            <li>
              <Link to="/destinations" className="hover:text-accent">
                About
              </Link>
            </li>

            <li>
              <Link to="/gallery" className="hover:text-accent">
                Contact
              </Link>
            </li>

            <li>
              <Link to="/blog" className="hover:text-accent">
                Resturant
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Quick Links */}
        <div className="text-left text-base/10">
          <h3 className="text-white font-semibold mb-3 font-serif text-lg">
            Contact Info
          </h3>

          <div>
            <p className="italic text-white">Address:</p>
            <h2 className="text-[#ffffffb3]">
              98 West 21th Street, Suite 721 New York NY 10016
            </h2>
          </div>
          <div>
            <p className="italic text-white">Phone:</p>
            <h2 className="text-[#ffffffb3]">(+1) 435 3533</h2>
          </div>
          <div>
            <p className="italic text-white">Email:</p>
            <h2 className="text-[#ffffffb3]">info@yourdomain.com</h2>
          </div>
        </div>

        {/* Column 4: Newsletter */}
        <div className="text-left text-base/10">
          <h3 className="text-white font-semibold mb-3 font-serif text-lg">
            Subscribe
          </h3>
          <p className="text-sm mb-3 text-[#ffffffb3]">
            Get travel inspiration and deals straight to your inbox.
          </p>
          <form className="flex flex-col gap-2">
            <div className="flex gap-10">
              <input
                type="email"
                placeholder=" Your email"
                className="italic px-3 py-2 rounded bg-[#1a1a1a] text-sm text-white focus:outline-none outline-none"
              />
              <button>
                <span className="text-white">
                  <FaPaperPlane />
                </span>
              </button>
            </div>
            <hr className="text-[#ffffffb3]"></hr>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className=" text-gray-400 text-center text-lg py-3 border-t border-gray-700">
        Copyright © {new Date().getFullYear()} All rights reserved | This
        template is made with by Colorlib.
      </div>
      <div className="flex gap-4 items-center justify-center mt-4  pb-32">
        <a href="https://facebook.com" target="_blank" rel="noreferrer">
          <FaFacebookF className="hover:text-accent" />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer">
          <FaInstagram className="hover:text-accent" />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noreferrer">
          <FaTwitter className="hover:text-accent" />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer">
          <FaLinkedinIn className="hover:text-accent" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
