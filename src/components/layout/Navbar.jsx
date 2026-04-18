// src/components/layout/Navbar.jsx
import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { ShoppingCart, Menu, X, Settings, Cog } from "lucide-react";

function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [menuOpen, setMenuOpen]     = useState(false);
  const [cartCount, setCartCount]   = useState(0);
  const navigate = useNavigate();

  // Shrink navbar on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 768) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const navLinks = [
    { to: "/",        label: "Home"     },
    { to: "/products", label: "Products" },
    { to: "/about",   label: "About"    },
    { to: "/contact", label: "Contact"  },
  ];

  const linkClass = ({ isActive }) =>
    `text-sm font-medium px-4 py-2 rounded-md transition-all duration-150 hover:scale-105 ${
      isActive
        ? "text-white bg-white/10"
        : "text-white/60 hover:text-white hover:bg-white/10"
    } after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-rust after:w-0 hover:after:w-full after:transition-all after:duration-300`;

  return (
    <>
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 border-b-2 border-rust ${
          scrolled ? "bg-steel/95 backdrop-blur-md" : "bg-steel"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-3 no-underline">
            <div className="w-9 h-9 bg-rust rounded-lg flex items-center justify-center shadow-lg shadow-rust/40">
              <Cog size={20} color="white" strokeWidth={2.5} />
            </div>
            <div>
              <div className="font-heading text-white text-xl font-extrabold tracking-widest leading-none">
                PRINCE AUTO PARTS
              </div>
              <div className="text-white/40 text-[10px] tracking-widest uppercase leading-none mt-0.5">
                Truck & Trailer Components
              </div>
            </div>
          </NavLink>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <NavLink key={link.to} to={link.to} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">

            {/* Admin link */}
            <NavLink
              to="/admin"
              className="hidden md:flex text-white/40 hover:text-white/80 p-2 rounded-md transition-colors"
              title="Admin Panel"
            >
              <Settings size={17} />
            </NavLink>

            {/* Cart button */}
            <button
              onClick={() => navigate("/products")}
              className="flex items-center gap-2 bg-rust hover:bg-rust-dark text-white text-sm font-semibold px-4 py-2 rounded-sm transition-all duration-150 shadow-md shadow-rust/30 hover:shadow-rust/50 hover:-translate-y-px"
            >
              <ShoppingCart size={16} />
              <span className="hidden sm:inline">Inquiry</span>
              {cartCount > 0 && (
                <span className="bg-gold text-steel text-[11px] font-bold rounded-full px-1.5 py-0.5 leading-none">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-white/70 hover:text-white p-2"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-steel-2 border-t border-white/10 px-6 py-3">
            {navLinks.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block py-3 text-sm border-b border-white/5 transition-colors ${
                    isActive ? "text-white font-semibold" : "text-white/60 hover:text-white"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/admin"
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-sm text-white/30 hover:text-white/60 transition-colors"
            >
              ⚙ Admin Panel
            </NavLink>
          </div>
        )}
      </nav>
    </>
  );
}

export default Navbar;