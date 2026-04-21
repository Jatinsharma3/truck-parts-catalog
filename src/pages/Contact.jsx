import React from "react";

const Contact = () => {
  return (
    <div className="space-y-12">

      {/* 🔥 HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-steel">Contact Us</h1>
        <p className="text-gray-500 mt-2">
          Get in touch for truck & trailer parts inquiries or support
        </p>
      </div>

      {/* 🔥 CONTACT INFO + FORM */}
      <div className="grid md:grid-cols-2 gap-10">

        {/* 📞 LEFT SIDE - INFO */}
        <div className="space-y-6">

          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h2 className="text-lg font-semibold mb-3 text-steel">
              📍 Address
            </h2>
            <p className="text-gray-600">
              Prince Auto Parts, Mundka Industrial Area-110041,<br />
              Delhi, India
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h2 className="text-lg font-semibold mb-3 text-steel">
              📞 Phone
            </h2>
            <p className="text-gray-600">+91 8448100177</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h2 className="text-lg font-semibold mb-3 text-steel">
              ✉ Email
            </h2>
            <p className="text-gray-600">support@princeautoparts.com</p>
          </div>

          {/* WhatsApp Quick Button */}
          <button
            onClick={() =>
              window.open(
                "https://wa.me/918448100177?text=Hi%20I%20need%20truck%20parts",
                "_blank"
              )
            }
            className="w-full flex items-center justify-center gap-2 bg-[#25d366] hover:bg-[#1ebe5d] text-white font-semibold py-3 rounded-xl transition shadow-md"
          >
            💬 Chat on WhatsApp
          </button>
        </div>

        {/* 📝 RIGHT SIDE - FORM */}
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-lg font-semibold mb-4 text-steel">
            Send a Message
          </h2>

          <form className="space-y-4">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-rust"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-rust"
            />

            <textarea
              placeholder="Your Message"
              rows="4"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-rust"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-rust hover:bg-rust-dark text-white font-semibold py-2.5 rounded-lg transition"
            >
              Send Message
            </button>

          </form>
        </div>

      </div>

      {/* 🗺 MAP SECTION (optional but 🔥) */}
      {/* <div className="rounded-2xl overflow-hidden shadow-md">
        <iframe
          title="map"
          src="https://maps.google.com/maps?q=Delhi&t=&z=13&ie=UTF8&iwloc=&output=embed"
          className="w-full h-[300px] border-0"
        ></iframe>
      </div> */}

    </div>
  );
};

export default Contact;