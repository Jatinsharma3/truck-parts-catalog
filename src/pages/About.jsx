import React from "react";

const About = () => {
  return (
    <div className="w-full">

      {/* 🔥 HERO */}
      <div className="mt-10 mx-6 md:mx-12 bg-gradient-to-r from-steel to-steel-2 text-white py-16 rounded-2xl text-center">
        <h1 className="text-3xl md:text-5xl font-extrabold mb-4">
          About Prince Auto Parts
        </h1>

        {/* ✅ CENTERED TEXT */}
        <p className="text-white/70 text-lg text-center max-w-2xl mx-auto">
          Delivering durable truck & trailer spare parts with trust since 1999
        </p>
      </div>

      {/* 🏭 MAIN CONTENT */}
      <div className="px-6 md:px-12 py-16 space-y-20">

        {/* 🏭 STORY */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-steel">
              Our Journey
            </h2>

            <p className="text-gray-600">
              <strong>Prince Auto Parts</strong> has been serving the automobile
              industry since <strong>1999</strong>.
            </p>

            <p className="text-gray-600">
              With <strong>25+ skilled workers</strong> and advanced machinery,
              we handle both bulk production and custom orders.
            </p>

            <p className="text-gray-600">
              Our focus is simple — deliver reliable products that keep your vehicles running smoothly.
            </p>
          </div>

          <div className="h-[280px] bg-gray-200 rounded-xl flex items-center justify-center">
            <span className="text-gray-400">Factory Image</span>
          </div>

        </div>

        {/* 📊 STATS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "1999", label: "Established" },
            { value: "25+", label: "Workers" },
            { value: "250+", label: "Products" },
            { value: "100%", label: "Satisfaction" },
          ].map((item, i) => (
            <div key={i} className="bg-white p-5 rounded-xl shadow-sm text-center">
              <h3 className="text-xl font-bold text-rust">{item.value}</h3>
              <p className="text-gray-500 text-sm">{item.label}</p>
            </div>
          ))}
        </div>

        {/* ⚙️ CAPABILITIES */}
        <div className="space-y-10">

          <h2 className="text-2xl md:text-3xl font-bold text-steel text-center">
            Our Capabilities
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Advanced Machinery",
                desc: "Modern equipment ensures precision manufacturing.",
              },
              {
                title: "Custom Orders",
                desc: "Products made exactly as per your requirements.",
              },
              {
                title: "Bulk Production",
                desc: "Large-scale manufacturing with timely delivery.",
              },
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-sm text-center">
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>

        {/* 🎯 MISSION */}
        <div className="flex justify-center">
          <div className="bg-rust text-white px-8 py-8 rounded-xl max-w-xl text-center shadow-md">
            <h2 className="text-xl font-semibold mb-3">
              Our Mission
            </h2>
            <p className="text-white/80">
              To provide high-quality truck parts at competitive prices while building long-term trust through reliability and service.
            </p>
          </div>
        </div>

      </div>

      {/* 🔥 FOOTER GAP */}
      {/* <div className="h-20" /> */}

    </div>
  );
};

export default About;