import React, { useEffect, useState } from "react";

import spareImg from "../assets/spare.webp";
import drum from "../assets/drum.jpg"
import clutch from "../assets/clutch.jpg"
import axle from "../assets/axle.jpg"
import med from "../assets/medium.avif"
const slides = [
  {
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7",
    title: "Premium Truck Parts",
    desc: "Reliable components built for performance and durability.",
  },
  {
    image: "https://images.unsplash.com/photo-1615906655593-ad0386982a0f",
    title: "Trusted Since 2006",
    desc: "Serving transport businesses across India.",
  },
  {
    image: spareImg,
    title: "Wide Product Range",
    desc: "Everything your truck needs in one place.",
  },
];

const products = [
  { name: "Brake Drum", img: drum },
  { name: "Clutch Plate", img: clutch },
  { name: "Axle Shaft", img: axle },
  { name: "Leaf Spring", img: med },
];

const Home = () => {
  const [current, setCurrent] = useState(0);

  // Auto slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full">

      {/* 🔥 HERO FULL WIDTH */}
      <div className=" relative w-full h-[80vh] overflow-hidden">

        <img
          src={slides[current].image}
          alt=""
          className="w-full h-full object-cover transition duration-700"
        />

        {/* overlay */}
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center px-6 md:px-16">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
            {slides[current].title}
          </h1>

          <p className="text-white/80 text-lg max-w-xl">
            {slides[current].desc}
          </p>

          <button className="mt-6 w-fit bg-rust hover:bg-rust-dark text-white px-6 py-3 rounded-lg font-semibold">
            Explore Products
          </button>
        </div>
      </div>

      {/* 🚚 PRODUCTS SECTION */}
      <div className="px-6 md:px-12 py-16 space-y-10">

        <h2 className="text-2xl font-bold text-steel border-l-4 border-rust pl-3">
          Featured Products
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {products.map((p, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden"
            >
              {/* image */}
              <div className="h-40 bg-gray-100 flex items-center justify-center border-b">
                <img
                  src={p.img}
                  alt={p.name}
                  className="h-28 object-contain"
                />
              </div>

              {/* content */}
              <div className="p-4 text-center space-y-2">
                <h3 className="font-semibold text-steel">{p.name}</h3>

                <button className="text-sm text-rust hover:underline">
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ⭐ WHY CHOOSE US (EMPTY SPACE BLOCK) */}
      <div className="px-6 md:px-12 pb-20">
        <div className="h-[250px] md:h-[300px] bg-gray-200 rounded-2xl flex items-center justify-center">
          <span className="text-gray-500 text-lg">
            Why Choose Us Section (Coming Soon)
          </span>
        </div>
      </div>

    </div>
  );
};

export default Home;