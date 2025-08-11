import React from "react";

const FeatureSection = () => {
  return (
    <>
      {/* Features Section */}
      <section className="bg-gray-100 py-16 mt-32 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-2xl md:text-3xl font-bold font-serif">
            Experience Once In Your Life Time
          </h1>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Far far away, behind the word mountains, far from the countries
            Vokalia and Consonantia, there live the blind texts.
          </p>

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
    </>
  );
};

export default FeatureSection;
