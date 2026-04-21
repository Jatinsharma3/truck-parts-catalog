import React, { useState } from "react";

// Images
import drum from "../assets/drum.jpg";
import clutch from "../assets/clutch.jpg";
import axle from "../assets/axle.jpg";
import med from "../assets/medium.avif";

/* ---------------- DATA ---------------- */
const products = [
  {
    id: 1,
    brand: "Tata",
    type: "Brake Drum",
    image: drum,
    variants: [
      { size: "20mm", images: [drum, drum] },
      { size: "40mm", images: [drum, drum] },
    ],
  },
  {
    id: 2,
    brand: "Tata",
    type: "Clutch Plate",
    image: clutch,
    variants: [
      { size: "Standard", images: [clutch, clutch] },
    ],
  },
  {
    id: 3,
    brand: "Leyland",
    type: "Axle Shaft",
    image: axle,
    variants: [
      { size: "Heavy", images: [axle, axle] },
    ],
  },
  {
    id: 4,
    brand: "Trailer",
    type: "Leaf Spring",
    image: med,
    variants: [
      { size: "Normal", images: [med, med] },
    ],
  },
  {
    id: 5,
    brand: "BharatBenz",
    type: "Leaf Spring",
    image: med,
    variants: [
      { size: "Normal", images: [med, med] },
    ],
  },
  {
    id: 6,
    brand: "Bolts",
    type: "Leaf Spring",
    image: med,
    variants: [
      { size: "Normal", images: [med, med] },
    ],
  },
];

/* ---------------- MAIN ---------------- */
const Products = () => {
  const [openBrand, setOpenBrand] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  /* GROUP BY BRAND */
  const grouped = products.reduce((acc, p) => {
    if (!acc[p.brand]) acc[p.brand] = [];
    acc[p.brand].push(p);
    return acc;
  }, {});

  /* FILTER */
  let filtered = products;
  if (selectedType) {
    filtered = products.filter((p) => p.type === selectedType);
  }

  return (
    <div className="flex max-w-7xl mx-auto px-4 py-10 gap-8">

      {/* 🔽 SIDEBAR */}
      <div className="w-64 space-y-4 bg-white p-4 rounded-xl shadow">

        <h2 className="text-lg font-bold">Categories</h2>

        {/* ALL PRODUCTS */}
        <div
          onClick={() => {
            setSelectedType(null);
            setSelectedProduct(null);
          }}
          className={`cursor-pointer px-4 py-2 rounded-lg ${
            !selectedType ? "bg-gray-200" : "hover:bg-gray-100"
          }`}
        >
          All Products
        </div>

        {/* BRANDS */}
        {Object.keys(grouped).map((brand) => (
          <div key={brand}>

            {/* BRAND BUTTON */}
            <button
              onClick={() =>
                setOpenBrand(openBrand === brand ? null : brand)
              }
              className={`w-full flex items-center justify-between px-4 py-2 rounded-lg transition ${
                openBrand === brand
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 hover:bg-orange-500 hover:text-white"
              }`}
            >
              {brand}

              {/* 🔄 ROTATING ARROW */}
              <span
                className={`transition-transform duration-300 ${
                  openBrand === brand ? "rotate-180" : ""
                }`}
              >
                ▼
              </span>
            </button>

            {/* DROPDOWN */}
            {openBrand === brand && (
              <div className="ml-3 mt-2 space-y-1 transition-all duration-300">

                {grouped[brand].map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      setSelectedType(p.type);
                      setSelectedProduct(null);
                    }}
                    className={`px-3 py-1 cursor-pointer rounded ${
                      selectedType === p.type
                        ? "bg-orange-100 text-orange-500 font-semibold"
                        : "hover:text-orange-500"
                    }`}
                  >
                    {p.type}
                  </div>
                ))}

              </div>
            )}

          </div>
        ))}
      </div>

      {/* 🔥 RIGHT CONTENT */}
      <div className="flex-1 space-y-6">

        {/* 🔥 HEADING + FILTER */}
        <div className="flex items-center justify-between">

          <div>
            <h1 className="text-3xl font-bold">
              {selectedProduct
                ? selectedProduct.type
                : selectedType
                ? selectedType
                : openBrand
                ? `${openBrand} Products`
                : "All Products"}
            </h1>

            {/* BREADCRUMB */}
            <div className="text-sm text-gray-500">
              Home {openBrand && `> ${openBrand}`} {selectedType && `> ${selectedType}`}
            </div>
          </div>

          {/* CLEAR FILTER */}
          {selectedType && (
            <button
              onClick={() => setSelectedType(null)}
              className="text-sm bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
            >
              Clear ✕
            </button>
          )}

        </div>

        <hr className="border-gray-200" />

        {/* 📦 PRODUCT GRID */}
        {!selectedProduct && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

            {filtered.length === 0 && (
              <p className="text-gray-500">No products found</p>
            )}

            {filtered.map((p) => (
              <div
                key={p.id}
                onClick={() => setSelectedProduct(p)}
                className="cursor-pointer bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-1 transition duration-300 overflow-hidden group"
              >
                {/* IMAGE */}
                <div className="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
                  <img
                    src={p.image}
                    alt=""
                    className="h-28 object-contain group-hover:scale-110 transition duration-300"
                  />

                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                    <span className="text-white text-sm font-semibold">
                      View Details
                    </span>
                  </div>
                </div>

                {/* TEXT */}
                <div className="p-3 text-center">
                  <h3 className="font-semibold text-gray-800">
                    {p.type}
                  </h3>
                  <p className="text-sm text-gray-500">{p.brand}</p>
                </div>
              </div>
            ))}

          </div>
        )}

        {/* 🔥 PRODUCT DETAIL */}
        {selectedProduct && (
          <div className="space-y-6">

            <button
              onClick={() => setSelectedProduct(null)}
              className="text-orange-500"
            >
              ← Back
            </button>

            <h2 className="text-2xl font-bold">
              {selectedProduct.type}
            </h2>

            {selectedProduct.variants.map((v, i) => (
              <div key={i}>
                <h3 className="font-semibold mb-2">
                  Size: {v.size}
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {v.images.map((img, j) => (
                    <img
                      key={j}
                      src={img}
                      alt=""
                      className="rounded shadow hover:scale-105 transition"
                    />
                  ))}
                </div>
              </div>
            ))}

            {/* WHATSAPP */}
            <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg">
              Enquire on WhatsApp
            </button>

          </div>
        )}

      </div>
    </div>
  );
};

export default Products;