import React from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

const destinations = [
  {
    title: "Food & Wines",
    image: "/img/s6.png",
    reviews: "3,239 reviews",
  },
  {
    title: "Resort & Spa",
    image: "/img/s5.png",
    reviews: "3,239 reviews",
  },
  {
    title: "Hotel Rooms",
    image: "/img/rb.png",
    reviews: "3,239 reviews",
  },
  {
    title: "Mountain Climbing",
    image: "/img/td.jpg",
    reviews: "3,239 reviews",
  },
];

const StarRating = () => (
  <div className="flex text-teal-400 space-x-1">
    <FaStar />
    <FaStar />
    <FaStar />
    <FaStarHalfAlt />
    <FaRegStar />
  </div>
);

const TopDestinations = () => {
  return (
    <section className="py-16 px-4 ">
      {/* Header */}
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold font-serif pt-10">
          Top Destinations
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto mt-4">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. In dolor,
          iusto doloremque quo odio repudiandae sunt eveniet? Enim facilis
          laborum voluptate id porro, culpa maiores quis, blanditiis laboriosam
          alias. Sed.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto mt-12 grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {destinations.map((dest, index) => (
          <div key={index} className=" p-2 text-left">
            <img
              src={dest.image}
              alt={dest.title}
              className="w-full h-48 object-cover rounded"
            />
            <h3 className="font-serif font-bold py-3 text-lg">{dest.title}</h3>

            {/* Rating and Reviews */}
            <div className="flex items-center justify-between">
              <StarRating />
              <span className="text-sm text-gray-500">{dest.reviews}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopDestinations;
