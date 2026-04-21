// src/components/layout/Footer.jsx
import { NavLink } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-steel text-white">

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <h3 className="font-heading text-2xl font-extrabold tracking-widest mb-3">
            PRINCE AUTO PARTS
          </h3>
          <p className="text-white/50 text-sm leading-relaxed mb-4">
            Premium truck & trailer components manufactured in India.
            Supplying fleet operators and dealers across the country since 1999.
          </p>
          <button
            onClick={() => window.open("https://wa.me/918448100177?text=Hi, I need truck parts", "_blank")}
            className="flex items-center gap-2 bg-[#25d366] hover:bg-[#1ebe5d] text-white text-sm font-semibold px-5 py-2.5 rounded-sm transition-all"
          >
            <MessageCircle size={16} />
            Chat on WhatsApp
          </button>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-heading text-lg font-bold tracking-wider mb-4 text-white/80">
            QUICK LINKS
          </h4>
          <div className="flex flex-col gap-2">
            {[
              { to: "/",         label: "Home"     },
              { to: "/products", label: "Products" },
              { to: "/about",    label: "About Us" },
              { to: "/contact",  label: "Contact"  },
            ].map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                className="text-white/50 hover:text-white text-sm transition-colors w-fit"
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading text-lg font-bold tracking-wider mb-4 text-white/80">
            CONTACT
          </h4>
          <div className="flex flex-col gap-3">
            {[
              { icon: <MapPin size={15}/>,  text: "Mundka Industrial Area Delhi 110041" },
              { icon: <Phone size={15}/>,   text: "+91 8448100177" },
              { icon: <Mail size={15}/>,    text: "sales@princeautoparts.in" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 text-white/50 text-sm">
                <span className="text-rust mt-0.5 shrink-0">{item.icon}</span>
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-white/30 text-xs">
          <span>© 2026 Prince Auto Parts. All rights reserved.</span>
          <span>Made with ♥ in India</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;