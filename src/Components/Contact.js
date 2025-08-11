import React from "react";
import Navbar from "./Navbar";
import HappyCustomer from "./HappyCustomer";
import { Link } from "react-router-dom";

const Contact = () => {
  return (
    <>
      {/* Hero Section */}
      <div className="relative min-h-screen overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center h-[700px] z-0"
          style={{ backgroundImage: "url('/img/s3.png')" }}
        ></div>

        <div className="absolute top-0 left-0 w-full z-50">
          <Navbar />
        </div>

        <div className="relative z-10 h-[700px] flex flex-col items-center justify-center text-center px-6 bg-gradient-to-b from-black/20 via-black/50 to-black/70">
          <h1 className="text-4xl md:text-6xl text-white font-bold font-serif">
            Contact Us
          </h1>
          <p className="text-white text-lg md:text-2xl mt-4">
            A free template by{" "}
            <Link className="text-gray-400 hover:underline hover:text-white transition duration-300 ease-in-out">
              Colorlib
            </Link>
            . Download and share!
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-x-16 mt-32 p-6 md:p-14">
        {/* Contact Form */}
        <div className="bg-white shadow-[0_3px_10px_rgb(0,0,0,0.2)] p-6 rounded-lg w-full max-w-[600px] mx-auto">
          <form>
            {/* Name & Phone Row */}
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex flex-col w-full">
                <label htmlFor="name" className="text-gray-400 mb-1 text-left">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  className="border-2 border-gray-300 focus:border-gray-500 outline-none h-[50px] px-4"
                />
              </div>

              <div className="flex flex-col w-full">
                <label htmlFor="phone" className="text-gray-400 mb-1 text-left">
                  Phone
                </label>
                <input
                  id="phone"
                  type="text"
                  className="border-2 border-gray-300 focus:border-gray-500 outline-none h-[50px] px-4"
                />
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col mt-4">
              <label htmlFor="email" className="text-gray-400 mb-1 text-left">
                Email
              </label>
              <input
                id="email"
                type="email"
                className="border-2 border-gray-300 focus:border-gray-500 outline-none h-[50px] px-4"
              />
            </div>

            {/* Message */}
            <div className="flex flex-col mt-4">
              <label htmlFor="message" className="text-gray-500 mb-1 text-left">
                Write Message
              </label>
              <textarea
                id="message"
                rows={10}
                className="border-2 border-gray-300 focus:border-gray-500 outline-none w-full rounded-sm p-4"
              ></textarea>
            </div>

            {/* Button */}
            <div className="flex flex-col text-left mt-6 mb-6">
              <button className="border-2 border-teal-500 hover:bg-teal-400 hover:text-white outline-none h-[50px] transition-colors">
                Send Message
              </button>
            </div>
          </form>
        </div>

        {/* Information Column */}
        <div className="font-serif space-y-6 text-left w-full max-w-[400px] mx-auto">
          <div>
            <p className="text-teal-500 uppercase">Address:</p>
            <h2 className="text-2xl md:text-3xl font-bold py-2">
              98 West 21th Street, Suite 721 New York NY 10016
            </h2>
          </div>
          <div>
            <p className="text-teal-500 uppercase">Phone:</p>
            <h2 className="text-2xl md:text-3xl font-bold py-2">
              (+1) 435 3533
            </h2>
          </div>
          <div>
            <p className="text-teal-500 uppercase">Email:</p>
            <h2 className="text-2xl md:text-3xl font-bold py-2">
              info@yourdomain.com
            </h2>
          </div>
        </div>
      </div>

      <section>
        <HappyCustomer />
      </section>
    </>
  );
};

export default Contact;
