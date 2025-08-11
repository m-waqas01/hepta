import React from "react";

const RecentBlog = () => {
  return (
    <section className="bg-teal-500 py-20 px-4">
      <div className="max-w-6xl mx-auto text-center ">
        <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold mb-6 pt-56">
          Recent Blog Posts
        </h2>
        <p className="max-w-2xl mx-auto text-base md:text-lg text-white">
          Far far away, behind the word mountains, far from the countries
          Vokalia and Consonantia, there live the blind texts. Separated they
          live in Bookmarksgrove right at the coast of the Semantics, a large
          language ocean.
        </p>
      </div>

      <div className="max-w-6xl mx-auto mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Card 1 */}
        <div className="bg-white rounded shadow overflow-hidden hover:shadow-lg transition text-left">
          <img src="/img/s6.png" alt="" className="w-full h-56 object-cover" />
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
        <div className="bg-white rounded shadow overflow-hidden hover:shadow-lg transition text-left">
          <img src="/img/s5.png" alt="" className="w-full h-56 object-cover" />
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
        <div className="bg-white rounded shadow overflow-hidden hover:shadow-lg transition text-left">
          <img src="/img/rb.png" alt="" className="w-full h-56 object-cover" />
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
    </section>
  );
};

export default RecentBlog;
