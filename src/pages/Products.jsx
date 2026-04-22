import { useState, useEffect } from "react";

/* IMAGES */
import drum from "../assets/drum.jpg";
import clutch from "../assets/clutch.jpg";
import axle from "../assets/axle.jpg";
import med from "../assets/medium.avif";

/* DATA */
const products = [
  { id: 1, brand: "Tata", type: "Center Bearing Brackets", image: drum },
  { id: 2, brand: "Tata", type: "CBB Jhula Patti", image: clutch },
  { id: 3, brand: "Tata", type: "Center Bearing Base Plate", image: clutch },
  { id: 4, brand: "Tata", type: "Engine Mounting Brackets", image: clutch },
  { id: 5, brand: "Tata", type: "Kamani Plate", image: clutch },
  { id: 6, brand: "Tata", type: "Brackets", image: clutch },
  { id: 7, brand: "Tata", type: "Silencer Patti", image: clutch },
  { id: 8, brand: "Tata", type: "Silencer Clamp", image: clutch },
  { id: 9, brand: "Tata", type: "Diesel Gauge", image: clutch },
  { id: 10, brand: "Tata", type: "Diesel Tank Patti", image: clutch },
  { id: 11, brand: "Leyland", type: "Axle Shaft", image: axle },
  { id: 12, brand: "Trailer", type: "Leaf Spring", image: med },
  { id: 13, brand: "BharatBenz", type: "Leaf Spring", image: med },
  { id: 14, brand: "Bolts", type: "Leaf Spring", image: med },
  { id: 15, brand: "Bolts", type: "Leaf", image: med },
  { id: 16, brand: "Bolts", type: "Leaf Sp", image: med },
  { id: 17, brand: "Bolts", type: "Leaf ring", image: med },
];

export default function Products() {
  const [openBrand, setOpenBrand] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const ITEMS_PER_PAGE = 12;

  const grouped = products.reduce((acc, p) => {
    if (!acc[p.brand]) acc[p.brand] = [];
    acc[p.brand].push(p);
    return acc;
  }, {});

  const filtered = selectedType
    ? products.filter((p) => p.type === selectedType)
    : openBrand
    ? products.filter((p) => p.brand === openBrand)
    : products;

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedType, openBrand]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filtered.slice(start, start + ITEMS_PER_PAGE);

  return (
    <div className="bg-gradient-to-br from-gray-100 to-gray-200 min-h-screen py-6 md:py-10">

      {/* 🔥 MOBILE BUTTON */}
      <div className="md:hidden px-4 mb-4">
        <button
          onClick={() => setIsDrawerOpen(true)}
          className="w-full bg-[#b7410e] text-white py-2 rounded-lg"
        >
          Filter Categories
        </button>
      </div>

      {/* 🔥 DRAWER (ONLY MOBILE) */}
      <div className={`fixed inset-0 z-50 md:hidden transition ${
  isDrawerOpen ? "visible" : "invisible"
}`}>
        {/* overlay */}
        <div
          onClick={() => setIsDrawerOpen(false)}
          className={`absolute inset-0 bg-black/40 transition-opacity ${
            isDrawerOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* drawer */}
        <div
          className={`absolute top-0 left-0 h-full w-72 bg-white shadow-xl p-4
          transform transition-transform duration-300 ${
            isDrawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <button
            onClick={() => setIsDrawerOpen(false)}
            className="mb-4 text-gray-600"
          >
            ✕ Close
          </button>

          {/* 🔥 SCROLLABLE CATEGORY (LIKE SLIDER) */}
          <div className="space-y-3 overflow-y-auto h-full">

            <button
              onClick={() => {
                setOpenBrand(null);
                setSelectedType(null);
                setIsDrawerOpen(false);
              }}
              className="w-full text-left px-4 py-2 rounded-xl bg-gray-100"
            >
              All Products
            </button>

            {Object.keys(grouped).map((brand) => {
              const isOpen = openBrand === brand;

              return (
                <div key={brand}>
                  <button
                    onClick={() => {
                      setOpenBrand(isOpen ? null : brand);
                      setSelectedType(null);
                    }}
                    className={`w-full flex justify-between px-4 py-2 rounded-xl ${
                      isOpen
                        ? "bg-[#b7410e] text-white"
                        : "bg-gray-100"
                    }`}
                  >
                    {brand}
                    <span>{isOpen ? "▲" : "▼"}</span>
                  </button>

                  {isOpen && (
                    <div className="mt-2 space-y-2">
                      {grouped[brand].map((p) => (
                        <div
                          key={p.id}
                          onClick={() => {
                            setSelectedType(p.type);
                            setIsDrawerOpen(false);
                          }}
                          className="px-4 py-2 rounded-full bg-gray-100 text-sm"
                        >
                          {p.type}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div> 
      
      {/* MAIN LAYOUT */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row gap-6">

        {/* 🔽 SIDEBAR */}
<div className="hidden md:flex md:w-64 bg-white/80 backdrop-blur-md rounded-3xl shadow-lg border border-gray-200 flex-col md:h-[80vh]">
          <h3 className="font-bold text-base md:text-lg p-4 md:p-5 border-b bg-gray-50 rounded-t-3xl">
            Categories
          </h3>

          <div className="md:overflow-y-auto px-4 pb-4 space-y-3">

            {/* ALL PRODUCTS */}
            <button
              onClick={() => {
                setOpenBrand(null);
                setSelectedType(null);
              }}
              className="w-full text-left px-4 py-2 mt-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-sm md:text-base"
            >
              All Products
            </button>

            {/* BRANDS */}
            {Object.keys(grouped).map((brand) => {
              const isOpen = openBrand === brand;

              return (
                <div key={brand}>

                  <button
                    onClick={() => {
                      setOpenBrand(isOpen ? null : brand);
                      setSelectedType(null);
                    }}
                    className={`w-full flex justify-between items-center px-4 py-2 rounded-xl transition text-sm md:text-base ${
                      isOpen
                        ? "bg-[#b7410e] text-white shadow"
                        : "bg-gray-100 hover:bg-[#b7410e] hover:text-white"
                    }`}
                  >
                    {brand}
                    <span>{isOpen ? "▲" : "▼"}</span>
                  </button>

                  {isOpen && (
                    <div className="mt-3 space-y-2">

                      {grouped[brand].map((p) => (
                        <div
                          key={p.id}
                          onClick={() => setSelectedType(p.type)}
                          className={`cursor-pointer px-4 py-2 rounded-full text-xs md:text-sm flex items-center justify-between transition ${
                            selectedType === p.type
                              ? "bg-[#b7410e] text-white shadow"
                              : "bg-gray-100 hover:bg-[#b7410e]/10 hover:text-[#b7410e]"
                          }`}
                        >
                          <span className="truncate">{p.type}</span>
                          <span className="text-xs opacity-60">→</span>
                        </div>
                      ))}

                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 🔥 PRODUCTS */}
        <div className="flex-1">

          <h1 className="text-xl md:text-3xl font-bold mb-4 md:mb-6">
            {selectedType
              ? selectedType
              : openBrand
              ? `${openBrand} Products`
              : "All Products"}
          </h1>

          {/* GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">

            {paginatedProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden group cursor-pointer hover:-translate-y-1"
              >
                {/* IMAGE */}
                <div className="h-32 md:h-40 bg-gray-100 flex items-center justify-center">
                  <img
                    src={p.image}
                    alt={p.type}
                    className="h-24 md:h-28 object-contain group-hover:scale-110 transition"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-3 md:p-4 text-center space-y-2 md:space-y-3">

                  <h3 className="font-semibold text-gray-800 text-sm md:text-base line-clamp-2">
                    {p.type}
                  </h3>

                  <p className="text-xs md:text-sm text-gray-500">{p.brand}</p>

                  {/* WHATSAPP BUTTON */}
                  <button
                    onClick={() => {
                      const message = `Hello,
I am interested in:
Product: ${p.type}
Brand: ${p.brand}

Please share more details.`;

                      const url = `https://wa.me/918448100177?text=${encodeURIComponent(message)}`;
                      window.open(url, "_blank");
                    }}
                    className="w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs md:text-sm font-semibold py-2 rounded-lg transition shadow-md hover:shadow-lg"
                  >
                    💬 Ask on WhatsApp
                  </button>

                </div>
              </div>
            ))}

          </div>

          {/* PAGINATION */}
          <div className="flex justify-center mt-8 md:mt-10 gap-2 flex-wrap">

            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 md:px-4 md:py-2 rounded-lg text-sm ${
                  currentPage === i + 1
                    ? "bg-[#b7410e] text-white"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                {i + 1}
              </button>
            ))}

          </div>
        </div>
      </div>
    </div>
  );
}