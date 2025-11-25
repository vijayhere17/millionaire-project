import React from "react";
import { useNavigate } from "react-router-dom";

import bags from "../assets/bags.jpg";
import blazer from "../assets/blazer.jpg";
import jeans from "../assets/jeans.jpg";
import perfume1 from "../assets/perfume1.jpg";
import shoes from "../assets/shoes.jpg";
import watch from "../assets/watch.jpg";

const TopCategories = () => {
  const navigate = useNavigate();

  // Category mapping for navigation
  const categoryRoutes = {
    HomeTravelEssential: "home-travel-essentials", // Blazer is clothing
    Jeans: "clothing", // Jeans is clothing
    Shoes: "footwear", // Shoes → footwear
    Watches: "accessories", // Watches → accessories
    Perfumes: "personal-care", // Perfumes → personal care
    Bags: "bags-luggage", // Bags → bags-luggage
  };

  const handleCategoryClick = (categoryName) => {
    const route = categoryRoutes[categoryName];
    if (route) navigate(`/category/${route}`);
  };

  return (
    <section className="container mx-auto px-4 py-10">
      <h2 className="text-4xl font-bold text-gray-900 mb-2">Top Categories</h2>

      <p className="text-gray-600 mb-8">
        Party we years to order allow asked of. We so opinion friends me message
        as delight.
      </p>

      {/* Grid setup */}
      <div
        className="
        grid
        grid-cols-3
        sm:grid-cols-4
        md:grid-cols-4
        lg:grid-cols-6 lg:grid-rows-2
        gap-4 lg:gap-6
      "
      >
        {/* BLAZER */}
        <div
          onClick={() => handleCategoryClick("HomeTravelEssential")}
          className="
            rounded-2xl overflow-hidden relative flex items-end bg-gray-100
            aspect-square cursor-pointer
            lg:aspect-auto lg:h-[300px]
            lg:col-span-2 lg:row-span-1
            hover:shadow-xl transition-shadow
          "
        >
          <img
            src={blazer}
            alt="Home/Travel Essentials"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black opacity-30"></div>

          <div className="relative z-10 p-3 lg:p-6 text-left">
            <div className="text-white text-lg lg:text-2xl font-bold mb-1 drop-shadow">
              Home/Travel Essentials
            </div>
            <div className="text-white text-sm lg:text-md">Men's</div>
          </div>
        </div>

        {/* SHOES */}
        <div
          onClick={() => handleCategoryClick("Shoes")}
          className="
            rounded-2xl overflow-hidden relative flex items-end bg-gray-100
            aspect-square cursor-pointer
            lg:aspect-auto lg:h-[624px]
            lg:col-span-2 lg:row-span-2
            hover:shadow-xl transition-shadow
          "
        >
          <img
            src={shoes}
            alt="Shoes"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black opacity-30"></div>

          <div className="relative z-10 p-3 lg:p-6 text-left">
            <div className="text-white text-lg lg:text-2xl font-bold mb-1 drop-shadow">
              Shoes
            </div>
            <div className="text-white text-sm lg:text-md">Footwear</div>
          </div>
        </div>

        {/* JEANS */}
        <div
          onClick={() => handleCategoryClick("Jeans")}
          className="
            rounded-2xl overflow-hidden relative flex items-end bg-gray-100
            aspect-square cursor-pointer
            lg:aspect-auto lg:h-[300px]
            lg:col-span-2 lg:row-span-1
            hover:shadow-xl transition-shadow
          "
        >
          <img
            src={jeans}
            alt="Jeans"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black opacity-30"></div>

          <div className="relative z-10 p-3 lg:p-6 text-left">
            <div className="text-white text-lg lg:text-2xl font-bold mb-1 drop-shadow">
              Jeans
            </div>
            <div className="text-white text-sm lg:text-md">Clothes</div>
          </div>
        </div>

        {/* WATCHES */}
        <div
          onClick={() => handleCategoryClick("Watches")}
          className="
            rounded-2xl overflow-hidden relative flex items-end bg-gray-100
            aspect-square cursor-pointer
            lg:aspect-auto lg:h-[300px]
            lg:col-span-2 lg:row-span-1
            hover:shadow-xl transition-shadow
          "
        >
          <img
            src={watch}
            alt="Watches"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black opacity-30"></div>

          <div className="relative z-10 p-3 lg:p-6 text-left">
            <div className="text-white text-lg lg:text-2xl font-bold mb-1 drop-shadow">
              Watches
            </div>
            <div className="text-white text-sm lg:text-md">Wear</div>
          </div>
        </div>

        {/* PERFUMES */}
        <div
          onClick={() => handleCategoryClick("Perfumes")}
          className="
            rounded-2xl overflow-hidden relative flex items-end bg-gray-100
            aspect-square cursor-pointer
            lg:aspect-auto lg:h-[300px]
            hover:shadow-xl transition-shadow
          "
        >
          <img
            src={perfume1}
            alt="Perfumes"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black opacity-30"></div>

          <div className="relative z-10 p-3 lg:p-6 text-left">
            <div className="text-white text-lg lg:text-2xl font-bold mb-1 drop-shadow">
              Perfumes
            </div>
            <div className="text-white text-sm lg:text-md">Fragrances</div>
          </div>
        </div>

        {/* BAGS */}
        <div
          onClick={() => handleCategoryClick("Bags")}
          className="
            rounded-2xl overflow-hidden relative flex items-end bg-gray-100
            aspect-square cursor-pointer
            lg:aspect-auto lg:h-[300px]
            hover:shadow-xl transition-shadow
          "
        >
          <img
            src={bags}
            alt="Bags"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black opacity-30"></div>

          <div className="relative z-10 p-3 lg:p-6 text-left">
            <div className="text-white text-lg lg:text-2xl font-bold mb-1 drop-shadow">
              Bags
            </div>
            <div className="text-white text-sm lg:text-md">Bag</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopCategories;
