import React, { useState } from "react";
import { Link } from "react-router-dom";

function Hadder() {
  const menuItems = [
    { name: "EVERYTHING", path: "/Everything" },
    { name: "WOMEN", path: "/Womens" },
    { name: "MEN", path: "/" },
    { name: "ACCESSORIES", path: "/" },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="w-full bg-black/10 py-5 px-6 md:px-10 flex justify-between items-center sticky top-0 z-50 text-black">
      {/* ==== LOGO ==== */}
      <div className="icon flex items-center">
        <Link to="/">
          <img
            src="https://rawariafashion.com/wp-content/uploads/2023/12/RF-01.svg"
            alt="Rawaria Logo"
            className="w-32 md:w-36"
          />
        </Link>
      </div>

      {/* ==== NAVIGATION DESKTOP ==== */}
      <nav className="hidden md:flex tabs gap-10 text-lg font-semibold">
        {menuItems.map((item, index) => (
          <Link
            key={index}
            to={item.path}
            className="
              inline-block opacity-80 
              transform transition-all duration-300 ease-out
              hover:-translate-y-1 hover:text-pink-600
            "
            style={{ transitionDelay: `${index * 60}ms` }}
          >
            {item.name}
          </Link>
        ))}
      </nav>

      {/* ==== RIGHT SIDE DESKTOP ==== */}
      <div className="hidden md:flex more items-center gap-8 text-lg font-semibold">
        <Link to="/about" className="hover:text-pink-400 cursor-pointer transition-colors">
          ABOUT
        </Link>
        <Link to="/contact" className="hover:text-pink-400 cursor-pointer transition-colors">
          CONTACT US
        </Link>
        <span className="hover:text-pink-400 cursor-pointer transition-colors">₹0.00</span>
      </div>

      {/* ==== MOBILE MENU BUTTON ==== */}
      <div className="md:hidden flex items-center">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="focus:outline-none"
        >
          <svg
            className="w-8 h-8 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      {/* ==== MOBILE MENU ==== */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-black/50 flex flex-col items-center py-4 gap-6 md:hidden">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className="text-white text-lg font-semibold hover:text-pink-400 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)} // close menu on click
            >
              {item.name}
            </Link>
          ))}
          <Link
            to="/about"
            className="text-white text-lg font-semibold hover:text-pink-400 transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            ABOUT
          </Link>
          <Link
            to="/contact"
            className="text-white text-lg font-semibold hover:text-pink-400 transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            CONTACT US
          </Link>
          <span className="text-white text-lg font-semibold hover:text-pink-400 transition-colors">
            ₹0.00
          </span>
        </div>
      )}
    </header>
  );
}

export default Hadder;
