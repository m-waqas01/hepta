import React from "react";
import { useState, useEffect } from "react";
import Navbar from "./Navbar";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const images = [
  "/img/Hero.png",
  "/img/about.png",
  "/img/s3.png",
  "/img/s4.png",
  "/img/s5.png",
  "/img/s6.png",
];
const Hotel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };
  return (
    <>
      {/* Hero Section */}
      <div className="relative min-h-screen overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center h-[700px] z-0"
          style={{ backgroundImage: "url('/img/s4.png')" }}
        ></div>

        <div className="absolute top-0 left-0 w-full z-50">
          <Navbar />
        </div>

        <div className="relative z-10 h-[700px] flex flex-col items-center justify-center text-center px-6 bg-gradient-to-b from-black/20 via-black/10 to-black/30">
          <h1 className="text-4xl md:text-6xl text-white font-bold font-serif">
            Our Hotel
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
      {/* Features Section */}
      <section className=" py-16  px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mt-20">
            {[
              { img: "/img/c1.svg", title: "Good Foods" },
              { img: "/img/c2.svg", title: "Travel Anywhere" },
              { img: "/img/c3.svg", title: "Airplane" },
              { img: "/img/c4.svg", title: "Beach Resort" },
              { img: "/img/c5.svg", title: "Mountain Climbing" },
              { img: "/img/c6.svg", title: "Hot Air Balloon" },
            ].map((card, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center px-4"
              >
                <img src={card.img} alt={card.title} className="w-20 mb-4" />
                <h2 className="font-serif font-bold text-2xl mb-2">
                  {card.title}
                </h2>
                <p className="text-gray-500">
                  Far far away, behind the word mountains, far from the
                  countries Vokalia and Consonantia, there live the blind texts.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* About Section */}
      {/* Family Room */}
      <section className="px-4 md:px-12 mt-32">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-10">
          {/* Image */}
          <div className="mb-10 lg:mb-0 lg:w-1/2 flex justify-center">
            <img
              src="/img/Hero.png"
              alt="about"
              className="w-full max-w-[500px] h-auto md:h-[500px] object-cover"
            />
          </div>

          {/* Text */}
          <div className="lg:w-1/3 text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl font-extrabold font-serif">
              Family Room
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
            <div className="mt-8">
              <a
                href="/"
                className="px-6 md:px-8 py-3 md:py-4 border-2 border-teal-500 text-black uppercase font-semibold hover:bg-teal-500 hover:text-white transition duration-300 ease-in-out md:text-lg"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Presidential Room */}
      <section className="px-4 md:px-16 mt-20 lg:mt-0">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-center gap-36 ">
          {/* Text */}
          <div className="lg:w-1/3 text-center lg:text-left lg:ml-16">
            <h2 className="text-3xl md:text-4xl font-extrabold font-serif">
              Presidential Room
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
            <div className="mt-8">
              <a
                href="/"
                className="px-6 md:px-8 py-3 md:py-4 border-2 border-teal-500 text-black uppercase font-semibold hover:bg-teal-500 hover:text-white transition duration-300 ease-in-out md:text-lg"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="mb-10 lg:mb-0 lg:w-1/2 flex justify-center">
            <img
              src="/img/Hero.png"
              alt="about"
              className="w-full max-w-[500px] h-auto md:h-[500px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* SliderSection */}
      <section>
        <div className="mt-32 px-4 md:px-16">
          {/* Heading */}
          <div className="text-center">
            <h2 className="font-serif text-4xl md:text-6xl font-extrabold mb-4 max-w-2xl mx-auto">
              Hotel Gallery
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Far far away, behind the word mountains, far from the countries
              Vokalia and Consonantia, there live the blind texts. Separated
              they live in Bookmarksgrove right at the coast of the Semantics, a
              large language ocean.
            </p>
          </div>

          {/* Image Slider */}
          <div className="relative mt-12 max-w-6xl mx-auto ">
            {/* Image */}
            <img
              src={images[currentIndex]}
              alt={`Slide ${currentIndex + 1}`}
              className="rounded-lg w-full h-64 md:h-[650px] object-cover transition duration-700 ease-in-out"
            />

            {/* Arrows (outside image) */}
            <button
              onClick={goToPrevious}
              className="absolute top-1/2 -translate-y-1/2 -left-10  text-4xl font-light p-2 transition"
              style={{ fontWeight: 300 }}
            >
              <FaChevronLeft />
            </button>

            <button
              onClick={goToNext}
              className="absolute top-1/2 -translate-y-1/2 -right-10  text-4xl font-light p-2 transition"
              style={{ fontWeight: 300 }}
            >
              <FaChevronRight />
            </button>

            {/* Dots - now over image */}
            <div className="absolute  bottom-5 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-4 h-4 rounded-full border-2 ${
                    index === currentIndex
                      ? "bg-transparent border-white"
                      : "bg-white border-transparent"
                  } transition`}
                ></button>
              ))}
            </div>
          </div>
        </div>
        {/* RecentBlog */}
        <section className="bg-gray-100 py-20 px-4 -mt-48">
          <div className="max-w-6xl mx-auto text-center ">
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold mb-6 pt-56">
              More Hotel Features
            </h2>
            <p className="max-w-2xl mx-auto text-base md:text-lg text-gray-400">
              Far far away, behind the word mountains, far from the countries
              Vokalia and Consonantia, there live the blind texts. Separated
              they live in Bookmarksgrove right at the coast of the Semantics, a
              large language ocean.
            </p>
          </div>

          <div className="max-w-6xl mx-auto mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded shadow overflow-hidden hover:shadow-lg transition text-left">
              <img
                src="/img/s6.png"
                alt=""
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="font-serif font-bold text-xl mb-2">
                  Five Reasons to Stay at Villa Resort
                </h3>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded shadow overflow-hidden hover:shadow-lg transition text-left">
              <img
                src="/img/s5.png"
                alt=""
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="font-serif font-bold text-xl mb-2">
                  Five Reasons to Stay at Villa Resort
                </h3>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded shadow overflow-hidden hover:shadow-lg transition text-left">
              <img
                src="/img/rb.png"
                alt=""
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h3 className="font-serif font-bold text-xl mb-2">
                  Five Reasons to Stay at Villa Resort
                </h3>
              </div>
            </div>
          </div>
        </section>
      </section>
    </>
  );
};

export default Hotel;
