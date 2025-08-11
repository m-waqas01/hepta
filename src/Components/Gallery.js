import React from "react";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";

const Gallery = () => {
  return (
    <>
      {/* Hero Section */}
      <div className="relative min-h-screen overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center h-[700px] z-0"
          style={{ backgroundImage: "url('/img/about.png')" }}
        ></div>

        <div className="absolute top-0 left-0 w-full z-50">
          <Navbar />
        </div>

        <div className="relative z-10 h-[700px] flex flex-col items-center justify-center text-center px-6 bg-gradient-to-b from-black/20 via-black/50 to-black/70">
          <h1 className="text-4xl md:text-6xl text-white font-bold font-serif">
            Gallery
          </h1>
          <p className="text-white text-lg md:text-2xl mt-4">
            A free template by{" "}
            <Link className="text-gray-400 hover:underline hover:text-white transition duration-300 ease-in-out">
              Colorlib
            </Link>
            . Download and share!
          </p>
        </div>
        <div className="mt-32 px-16 space-y-10 mb-32">
          {/* Grid Section 1 */}
          <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4">
            <img
              src="/img/s6.png"
              alt="Destination 1"
              className="w-full h-auto rounded-lg object-cover"
            />
            <img
              src="/img/s5.png"
              alt="Destination 2"
              className="w-full h-auto rounded-lg object-cover"
            />
            <img
              src="/img/rb.png"
              alt="Destination 3"
              className="w-full h-auto rounded-lg object-cover"
            />
            <img
              src="/img/td.jpg"
              alt="Destination 4"
              className="w-full h-auto rounded-lg object-cover"
            />
            <img
              src="/img/rb.png"
              alt="Destination 5"
              className="w-full h-auto rounded-lg object-cover"
            />
            <img
              src="/img/td.jpg"
              alt="Destination 6"
              className="w-full h-auto rounded-lg object-cover"
            />
            <img
              src="/img/s6.png"
              alt="Destination 7"
              className="w-full h-auto rounded-lg object-cover"
            />
            <img
              src="/img/s5.png"
              alt="Destination 8"
              className="w-full h-auto rounded-lg object-cover"
            />
          </div>

          {/* Grid Section 2 - Only 2 Images per row */}
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2">
            <img
              src="/img/s6.png"
              alt="Special Destination 1"
              className="w-full h-[400px] rounded-lg object-cover"
            />
            <img
              src="/img/s5.png"
              alt="Special Destination 2"
              className="w-full h-[400px] rounded-lg object-cover"
            />
          </div>

          {/* Grid Section 3 */}
          <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4">
            <img
              src="/img/s6.png"
              alt="Destination 9"
              className="w-full h-auto rounded-lg object-cover"
            />
            <img
              src="/img/s3.png"
              alt="Destination 10"
              className="w-full h-auto rounded-lg object-cover"
            />
            <img
              src="/img/rb.png"
              alt="Destination 11"
              className="w-full h-auto rounded-lg object-cover"
            />
            <img
              src="/img/td.jpg"
              alt="Destination 12"
              className="w-full h-auto rounded-lg object-cover"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Gallery;
