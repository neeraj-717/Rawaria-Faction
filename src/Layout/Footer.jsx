import React from "react";

function Footer() {
  return (
    <footer className="bg-black/10  py-10 px-6 md:px-20 border-t border-gray-800">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* ==== BRAND ==== */}
        <div>
          <h1 className="text-3xl font-extrabold relative group inline-block cursor-pointer">
            <span className="transition-colors duration-500 ease-in-out group-hover:text-pink-400">
              R
            </span>
            <span
              className="
                absolute left-full ml-2 top-1/2 -translate-y-1/2
                opacity-0 group-hover:opacity-100
                translate-x-2 group-hover:translate-x-0
                transition-all duration-700 ease-out
                text-3xl font-extrabold text-pink-400
              "
            >
              AWARIA
            </span>
          </h1>
          <p className=" mt-3 text-sm leading-relaxed">
            Elevate your fashion with Rawaria — your destination for elegant,
            modern, and trendsetting styles.
          </p>
        </div>

        {/* ==== SHOP ==== */}
        <div>
          <h2 className="text-lg font-semibold mb-3 text-pink-400">SHOP</h2>
          <ul className="space-y-2 ">
            <li className="hover:text-pink-400 cursor-pointer">Women</li>
            <li className="hover:text-pink-400 cursor-pointer">Men</li>
            <li className="hover:text-pink-400 cursor-pointer">Accessories</li>
            <li className="hover:text-pink-400 cursor-pointer">Everything</li>
          </ul>
        </div>

        {/* ==== SUPPORT ==== */}
        <div>
          <h2 className="text-lg font-semibold mb-3 text-pink-400">SUPPORT</h2>
          <ul className="space-y-2 ">
            <li className="hover:text-pink-400 cursor-pointer">About Us</li>
            <li className="hover:text-pink-400 cursor-pointer">Contact</li>
            <li className="hover:text-pink-400 cursor-pointer">FAQs</li>
            <li className="hover:text-pink-400 cursor-pointer">Return Policy</li>
          </ul>
        </div>

        {/* ==== NEWSLETTER ==== */}
        <div>
          <h2 className="text-lg font-semibold mb-3 text-pink-400">
            NEWSLETTER
          </h2>
          <p className=" text-sm mb-3">
            Subscribe to get updates on new collections and special offers.
          </p>
          <div className="flex items-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 rounded-l-md bg-gray-800 text-white text-sm outline-none focus:ring-2 focus:ring-pink-400"
            />
            <button className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-r-md text-sm font-semibold">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* ==== BOTTOM BAR ==== */}
      <div className="border-t border-gray-800 mt-10 pt-5 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} Rawaria Fashion. All rights reserved.</p>
        <div className="flex gap-4 mt-3 md:mt-0">
          <a href="#" className="hover:text-pink-400">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-pink-400">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
