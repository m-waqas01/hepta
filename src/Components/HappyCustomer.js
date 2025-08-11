import React from "react";

const HappyCustomer = () => {
  return (
    <>
      <section className="bg-gray-100 py-16  px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-2xl md:text-4xl lg:text-6xl font-extrabold font-serif pt-16">
            Happy Customers
          </h1>

          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mt-20">
            {[
              { img: "/img/hc1.png", title: "— Clare Gupta" },
              { img: "/img/hc2.png", title: "— Rogie Slater" },
              { img: "/img/hc3.png", title: "— John Doe" },
            ].map((card, idx) => (
              <div key={idx} className="flex flex-col text-left px-4">
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-20 mb-4 rounded-full"
                />

                <p className="text-gray-500 font-serif">
                  “Far far away, behind the word mountains, far from the
                  countries Vokalia and Consonantia, there live the blind texts.
                  Separated they live in Bookmarksgrove right at the coast of
                  the Semantics, a large language ocean.”
                </p>
                <p className="font-serif text-gray-500 mt-4">{card.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default HappyCustomer;
