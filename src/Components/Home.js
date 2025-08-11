import React from "react";
import Navbar from "./Navbar";
import { useEffect } from "react";
import { FaPlay } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { FaRegCircle } from "react-icons/fa6";
import SliderSection from "./SliderSection";
import HappyCustomer from "./HappyCustomer";
import TopDestinations from "./TopDestinations";
import FeatureSection from "./FeatureSection";
import AOS from "aos";

const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);
  return (
    <>
      {/* Hero Section */}
      <div className="relative min-h-screen overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center h-[700px] z-0"
          style={{ backgroundImage: "url('/img/Hero.png')" }}
        ></div>

        <div className="absolute top-0 left-0 w-full z-50">
          <Navbar />
        </div>

        <div className="relative z-10 h-[700px] flex flex-col items-center justify-center text-center px-6 bg-gradient-to-b from-black/20 via-black/50 to-black/70">
          <h1 className="text-4xl md:text-6xl text-white font-bold font-serif">
            Travel & Tours
          </h1>
          <p className="text-white text-lg md:text-2xl mt-4">
            A free template by{" "}
            <Link className="text-gray-400 hover:underline hover:text-white transition duration-300 ease-in-out">
              Colorlib
            </Link>
            . Download and share!
          </p>
          <div className="mt-8">
            <a
              href="/"
              className="px-6 md:px-8 py-3 md:py-4 border-2 border-white text-white font-semibold hover:bg-white hover:text-gray-900 transition duration-300 ease-in-out text-base md:text-lg uppercase"
            >
              Visit colorlib
            </a>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center justify-center text-white">
          <FaPlay className="rotate-90 mb-1" />
          <Link to={"/"} className="text-sm">
            Scroll Down
          </Link>
        </div>
      </div>

      {/* About Section */}
      <section className="px-4 md:px-12 mt-32  animate-appear">
        <div className="flex flex-col lg:flex-row items-center justify-center">
          <div
            data-taos-offset="200"
            className="lg:w-1/2 mb-10 lg:mb-0 taos:translate-x-[-100px] taos:opacity-0"
          >
            <img
              src="/img/about.png"
              alt="about"
              className="w-full max-w-md mx-auto"
            />
          </div>
          <div className="lg:w-1/2 text-center lg:text-left lg:px-10">
            <h2 className="text-3xl md:text-4xl font-extrabold font-serif">
              Welcome To Our Website
            </h2>
            <p className="mt-6 text-gray-400">
              Far far away, behind the word mountains, far from the countries
              Vokalia and Consonantia, there live the blind texts. Separated
              they live in Bookmarksgrove right at the coast of the Semantics, a
              large language ocean.
            </p>
            <p className="mt-6 text-gray-400">
              A small river named Duden flows by their place and supplies it
              with the necessary regelialia.
            </p>
            <Link
              to="https://vimeo.com/channels/staffpicks/93951774"
              className="flex items-center justify-center lg:justify-start text-teal-400 mt-8"
            >
              <span className="relative w-10 h-10 hover:text-black">
                <FaPlay className="text-2xl absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10" />
                <FaRegCircle className="w-[300px] h-[70px] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-400" />
              </span>
              <span className="ml-6 text-xl md:text-2xl mt-1 font-semibold">
                Watch The Video
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section>
        <FeatureSection />
      </section>

      {/* Slider Section */}
      <section className="mt-32">
        <SliderSection />
      </section>
      <section>
        <HappyCustomer />
      </section>
      <section>
        <TopDestinations />
      </section>
    </>
  );
};

export default Home;
