import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

// Images
import spareImg from "../assets/spare.webp";
import drum from "../assets/drum.jpg";
import clutch from "../assets/clutch.jpg";
import axle from "../assets/axle.jpg";
import med from "../assets/medium.avif";
import tata from "../assets/tata-truck-1.avif";
import tatas from "../assets/tata-2.png";

/* ---------------- HERO SLIDES ---------------- */
const slides = [
  {
    image: tatas,
    title: "Premium Truck & Trailer Spare Parts",
    desc: "Reliable components built for performance and durability.",
  },
  {
    image: tata,
    title: "Trusted Since 1999",
    desc: "India leading manufactures of truck & trailer spare parts",
  },
  {
    image: spareImg,
    title: "Wide Product Range",
    desc: "Everything your truck needs in one place.",
  },
];

/* ---------------- PRODUCTS ---------------- */
const truckProducts = [
  { name: "Brake Drum", img: drum },
  { name: "Clutch Plate", img: clutch },
  { name: "Axle Shaft", img: axle },
  { name: "Heavy Drum", img: drum },
  { name: "Premium Clutch", img: clutch },
  { name: "Heavy Drum", img: drum },
  { name: "Premium Clutch", img: clutch },
];

const trailerProducts = [
  { name: "Leaf Spring", img: med },
  { name: "Trailer Axle", img: axle },
  { name: "Heavy Drum", img: drum },
  { name: "Suspension Kit", img: med },
  { name: "Trailer Hub", img: axle },
  { name: "Suspension Kit", img: med },
  { name: "Trailer Hub", img: axle },
];

/* ---------------- SLIDER COMPONENT ---------------- */
const ProductSlider = ({ title, products }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 border-l-4 border-rust pl-3">
        {title}
      </h2>

      <Swiper
        modules={[Navigation, Autoplay]}
        style={{
          "--swiper-navigation-color": "#C0392B",
        }}
        spaceBetween={24}
        navigation
        autoplay={{ delay: 3000 }}
        loop={true}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
        }}
      >
        {products.map((p, i) => (
          <SwiperSlide key={i}>
            {/* CARD */}
            <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-300 overflow-hidden">

              {/* IMAGE */}
              <div className="h-44 bg-gray-50 flex items-center justify-center border-b overflow-hidden">
                <img
                  src={p.img}
                  alt={p.name}
                  className="h-28 object-contain group-hover:scale-110 transition duration-300"
                />
              </div>

              {/* CONTENT */}
              <div className="p-4 text-center space-y-2">
                <h3 className="font-semibold text-gray-800 group-hover:text-rust transition">
                  {p.name}
                </h3>

                <button className="text-sm text-rust font-medium hover:underline">
                  View Details →
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

/* ---------------- MAIN ---------------- */
const Home = () => {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full">

      {/* HERO */}
      <div className="relative w-full h-[80vh] overflow-hidden">
        <img
          src={slides[current].image}
          alt=""
          className="w-full h-full object-cover transition duration-700"
        />

        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center px-6 md:px-16">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
            {slides[current].title}
          </h1>

          <p className="text-white/80 text-lg max-w-xl">
            {slides[current].desc}
          </p>

          <button onClick={() => {
            navigate("/products");
            window.scrollTo(0, 0);
          }}
            className="mt-6 w-fit bg-rust hover:bg-rust-dark text-white px-6 py-3 rounded-lg font-semibold cursor-pointer">
            Explore Products </button>
        </div>
      </div>

      {/* PRODUCT SECTIONS */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 space-y-16">

        <ProductSlider
          title="🚚 Truck Parts (Recommended)"
          products={truckProducts}
        />

        <ProductSlider
          title="🚛 Trailer Parts (Top Demand)"
          products={trailerProducts}
        />

      </div>

      {/* WHY SECTION */}
      <div className="bg-gray-100 py-20">
  <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">

    {/* 🔥 TITLE */}
    <div className="text-center space-y-3">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
        Why Choose Us
      </h2>
      <p className="text-gray-500 max-w-2xl mx-auto">
        Delivering precision-engineered truck & trailer spare parts with unmatched quality and reliability since 1999.
      </p>
    </div>

    {/* 🚀 FEATURES GRID */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

      {/* CARD 1 */}
      <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition space-y-3">
        <h3 className="text-xl font-semibold text-rust">
          🏭 Advanced Manufacturing
        </h3>
        <p className="text-gray-600 text-sm">
          Equipped with heavy-duty machinery and modern production techniques, we ensure precision, durability, and consistent quality in every component.
        </p>
      </div>

      {/* CARD 2 */}
      <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition space-y-3">
        <h3 className="text-xl font-semibold text-rust">
          🕰️ Since 1999 Experience
        </h3>
        <p className="text-gray-600 text-sm">
          With over two decades of industry expertise, we are a trusted name in manufacturing high-performance truck and trailer spare parts across India.
        </p>
      </div>

      {/* CARD 3 */}
      <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition space-y-3">
        <h3 className="text-xl font-semibold text-rust">
          🚚 Wide Product Range
        </h3>
        <p className="text-gray-600 text-sm">
          From brake systems to suspension components, we offer a comprehensive range of parts suitable for Tata, Leyland, BharatBenz, and trailers.
        </p>
      </div>

      {/* CARD 4 */}
      <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition space-y-3">
        <h3 className="text-xl font-semibold text-rust">
          📦 Bulk & Custom Orders
        </h3>
        <p className="text-gray-600 text-sm">
          Whether it’s a small requirement or large-scale bulk order, we are capable of fulfilling customized demands efficiently and on time.
        </p>
      </div>

      {/* CARD 5 */}
      <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition space-y-3">
        <h3 className="text-xl font-semibold text-rust">
          ⭐ Quality Assurance
        </h3>
        <p className="text-gray-600 text-sm">
          Every product undergoes strict quality checks to ensure reliability, strength, and long-lasting performance under heavy-duty conditions.
        </p>
      </div>

      {/* CARD 6 */}
      <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition space-y-3">
        <h3 className="text-xl font-semibold text-rust">
          🤝 Customer Satisfaction
        </h3>
        <p className="text-gray-600 text-sm">
          Our priority is building long-term relationships by delivering consistent quality, timely supply, and reliable service.
        </p>
      </div>

    </div>

  </div>
</div>









    </div>
  );
};

export default Home;