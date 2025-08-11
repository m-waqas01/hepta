import React, { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import RecentBlog from "./RecentBlog";

const images = [
  "/img/Hero.png",
  "/img/about.png",
  "/img/s3.png",
  "/img/s4.png",
  "/img/s5.png",
  "/img/s6.png",
];

const SliderSection = () => {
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
    <section>
      <div className="mt-32 px-4 md:px-16">
        {/* Heading */}
        <div className="text-center">
          <h2 className="font-serif text-4xl md:text-6xl font-extrabold mb-4 max-w-2xl mx-auto">
            International Tour Management.
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Far far away, behind the word mountains, far from the countries
            Vokalia and Consonantia, there live the blind texts. Separated they
            live in Bookmarksgrove right at the coast of the Semantics, a large
            language ocean.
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
      <section className="-mt-48">
        <RecentBlog />
      </section>
    </section>
  );
};

export default SliderSection;
