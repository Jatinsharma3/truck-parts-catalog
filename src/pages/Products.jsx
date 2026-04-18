import React, { useState } from "react";

import drum from "../assets/drum.jpg"
import clutch from "../assets/clutch.jpg"
import axle from "../assets/axle.jpg"
import med from "../assets/medium.avif"

const categories = ["All", "Engine", "Brakes", "Suspension", "Electrical"];

const allProducts = [
  { name: "Brake Drum", category: "Brakes", img: drum },
  { name: "Clutch Plate", category: "Engine", img: clutch },
  { name: "Leaf Spring", category: "Suspension", img: med },
  { name: "Headlight", category: "Electrical", img: "https://via.placeholder.com/200" },
  { name: "Axle Shaft", category: "Engine", img: axle },
];

const Products = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts =
    activeCategory === "All"
      ? allProducts
      : allProducts.filter((p) => p.category === activeCategory);

  return (
    <div className="space-y-10">

      {/* 🔥 PAGE TITLE */}
      <div>
        <h1 className="text-3xl font-bold text-steel">Truck Parts</h1>
        <p className="text-gray-500 mt-2">
          Browse our wide range of high-quality components
        </p>
      </div>

      {/* 🔥 CATEGORY FILTER */}
      <div className="flex flex-wrap gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              activeCategory === cat
                ? "bg-rust text-white"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 🚚 PRODUCTS GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {filteredProducts.map((p, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden group"
          >
            <div className="h-40 bg-gray-100 flex items-center justify-center">
              <img
                src={p.img}
                alt={p.name}
                className="h-28 object-contain group-hover:scale-110 transition"
              />
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-steel">{p.name}</h3>

              {/* WhatsApp Recommendation Button */}
              <button
                onClick={() =>
                  window.open(
                    `https://wa.me/918448100177?text=${encodeURIComponent(
                      `Hi, I want to inquire about ${p.name}`
                    )}`,
                    "_blank"
                  )
                }
                className="mt-3 w-full bg-[#25d366] hover:bg-[#1ebe5d] text-white text-sm font-semibold py-2 rounded-lg transition"
              >
                Ask on WhatsApp
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Products;