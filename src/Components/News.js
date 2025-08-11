import React from "react";
import Navbar from "./Navbar";
import { IoSearch } from "react-icons/io5";
import { Link } from "react-router-dom";

const News = () => {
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
            Blog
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

      {/* Main Content and Sidebar Container */}
      <div className="max-w-6xl mx-auto mt-16 flex flex-col md:flex-row gap-8">
        {/* Main Content - Occupies 2/3 width */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-8 self-start">
          {/* Card 1 */}
          <div className="bg-white rounded shadow overflow-hidden hover:shadow-lg transition text-left h-auto">
            <img
              src="/img/s6.png"
              alt=""
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <span className="text-gray-400 text-xs uppercase block mb-2">
                February 26, 2018
              </span>
              <h3 className="font-serif font-bold text-xl mb-2">
                45 Best Places To Unwind
              </h3>
              <p className="text-gray-600 text-sm">
                Far far away, behind the word mountains, far from the countries
                Vokalia and Consonantia, there live the blind texts.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded shadow overflow-hidden hover:shadow-lg transition text-left h-auto">
            <img
              src="/img/s5.png"
              alt=""
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <span className="text-gray-400 text-xs uppercase block mb-2">
                February 26, 2018
              </span>
              <h3 className="font-serif font-bold text-xl mb-2">
                45 Best Places To Unwind
              </h3>
              <p className="text-gray-600 text-sm">
                Far far away, behind the word mountains, far from the countries
                Vokalia and Consonantia, there live the blind texts.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded shadow overflow-hidden hover:shadow-lg transition text-left h-auto">
            <img
              src="/img/s5.png"
              alt=""
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <span className="text-gray-400 text-xs uppercase block mb-2">
                February 26, 2018
              </span>
              <h3 className="font-serif font-bold text-xl mb-2">
                45 Best Places To Unwind
              </h3>
              <p className="text-gray-600 text-sm">
                Far far away, behind the word mountains, far from the countries
                Vokalia and Consonantia, there live the blind texts.
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded shadow overflow-hidden hover:shadow-lg transition text-left h-auto">
            <img
              src="/img/s5.png"
              alt=""
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <span className="text-gray-400 text-xs uppercase block mb-2">
                February 26, 2018
              </span>
              <h3 className="font-serif font-bold text-xl mb-2">
                45 Best Places To Unwind
              </h3>
              <p className="text-gray-600 text-sm">
                Far far away, behind the word mountains, far from the countries
                Vokalia and Consonantia, there live the blind texts.
              </p>
            </div>
          </div>

          {/* Card 5 */}
          <div className="bg-white rounded shadow overflow-hidden hover:shadow-lg transition text-left h-auto">
            <img
              src="/img/s5.png"
              alt=""
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <span className="text-gray-400 text-xs uppercase block mb-2">
                February 26, 2018
              </span>
              <h3 className="font-serif font-bold text-xl mb-2">
                45 Best Places To Unwind
              </h3>
              <p className="text-gray-600 text-sm">
                Far far away, behind the word mountains, far from the countries
                Vokalia and Consonantia, there live the blind texts.
              </p>
            </div>
          </div>

          {/* Card 6 */}
          <div className="bg-white rounded shadow overflow-hidden hover:shadow-lg transition text-left h-auto">
            <img
              src="/img/s5.png"
              alt=""
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <span className="text-gray-400 text-xs uppercase block mb-2">
                February 26, 2018
              </span>
              <h3 className="font-serif font-bold text-xl mb-2">
                45 Best Places To Unwind
              </h3>
              <p className="text-gray-600 text-sm">
                Far far away, behind the word mountains, far from the countries
                Vokalia and Consonantia, there live the blind texts.
              </p>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div>
          {/* Card 1 */}
          <div className="bg-white shadow-lg py-10 flex justify-center">
            <div className="relative">
              <IoSearch className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-500 text-xl" />
              <input
                type="text"
                placeholder="Search"
                className="border-2 border-gray-400 focus:border-gray-500 outline-none  h-[50px] w-64 pl-10 pr-4 placeholder-gray-400"
              />
            </div>
          </div>

          {/* Card 2 */}
          <div className="mt-10 bg-white shadow-lg p-6">
            <h2 className="text-left">Popular Post</h2>

            <div className="flex pt-6">
              <img src="/img/s6.png" alt="" className="w-32 " />
              <div className="text-left pl-6">
                <span className="text-gray-400">February 27, 2018</span>
                <h2 className=" font-bold">Free Template by Colorlib</h2>
              </div>
            </div>

            <div className="flex pt-6">
              <img src="/img/s5.png" alt="" className="w-32 " />
              <div className="text-left pl-6">
                <span className="text-gray-400">February 27, 2018</span>
                <h2 className=" font-bold">Free Template by Colorlib</h2>
              </div>
            </div>

            <div className="flex pt-6">
              <img src="/img/s6.png" alt="" className="w-32 " />
              <div className="text-left pl-6">
                <span className="text-gray-400">February 27, 2018</span>
                <h2 className=" font-bold">Free Template by Colorlib</h2>
              </div>
            </div>

            <div className="flex pt-6">
              <img src="/img/s5.png" alt="" className="w-32 " />
              <div className="text-left pl-6">
                <span className="text-gray-400">February 27, 2018</span>
                <h2 className=" font-bold">Free Template by Colorlib</h2>
              </div>
            </div>

            <div className="flex pt-6">
              <img src="/img/rb.png" alt="" className="w-32 " />
              <div className="text-left pl-6">
                <span className="text-gray-400">February 27, 2018</span>
                <h2 className=" font-bold">Free Template by Colorlib</h2>
              </div>
            </div>
          </div>
          {/* Card 3 */}
          <div className="mt-10 bg-white shadow-lg p-6">
            <h2 className="text-left">Categories</h2>
            <div className="flex pt-6 ">
              <div className="flex gap-48 text-left pl-6 ">
                <p className="text-teal-500 font-thin">Events</p>
                <p className="text-gray-400 font-sans">(12)</p>
              </div>
            </div>
            <hr className="my-4 border-t border-gray-300 mx-6"></hr>

            <div className="flex pt-6 ">
              <div className="flex gap-44 text-left pl-6 ">
                <p className="text-teal-500 font-thin">Resto bar</p>
                <p className="text-gray-400 font-sans">(4)</p>
              </div>
            </div>
            <hr className="my-4 border-t border-gray-300 mx-6"></hr>

            <div className="flex pt-6 ">
              <div className="flex gap-40 text-left pl-6 ">
                <p className="text-teal-500 font-thin">Celebration</p>
                <p className="text-gray-400 font-sans">(23)</p>
              </div>
            </div>
            <hr className="my-4 border-t border-gray-300 mx-6"></hr>

            <div className="flex pt-6 ">
              <div className="flex gap-48 text-left pl-6 ">
                <p className="text-teal-500 font-thin">Promo</p>
                <p className="text-gray-400 font-sans">(8)</p>
              </div>
            </div>
            <hr className="my-4 border-t border-gray-300 mx-6"></hr>
          </div>
        </div>
      </div>
      <div className="flex p-4 max-w-xl mx-auto ml-14 gap-6 mt-16">
        <div className="bg-teal-500 p-2 text-xl w-12 h-12 rounded-full text-white text-center items-center">
          <button>1</button>
        </div>
        <div className="w-12 h-12 p-2 rounded-full text-teal-500   hover:bg-gray-300 text-xl">
          <button>2</button>
        </div>
        <div className="w-12 h-12 p-2 rounded-full  text-teal-500 hover:bg-gray-300 text-xl">
          <button>3</button>
        </div>
      </div>
    </>
  );
};

export default News;
