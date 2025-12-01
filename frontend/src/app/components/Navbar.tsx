"use client";

import React from "react";
import { ShoppingCart, Heart } from "lucide-react";
import MegaMenu from "./MegaMenu";
import { useHover } from "@/app/hooks/useHover";

const Navbar: React.FC = () => {
  const {
    activeMenu,
    styleButtonRef,
    industryButtonRef,
    menuRef,
    handleMouseEnter,
    handleMouseLeave,
    handleMenuMouseLeave,
  } = useHover();

  return (
    <nav className="bg-white relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left Side: Logo and Links */}
          <div className="flex items-center space-x-6">
            <div className="text-2xl font-bold text-gray-900 tracking-tight">
              BrandBucket
            </div>

            <div className="hidden md:flex items-center ml-60">
              <span className="text-gray-900 font-extrabold mr-3 text-lg">
                Buy business names:
              </span>
              <button
                ref={styleButtonRef}
                onMouseEnter={() => handleMouseEnter("style")}
                onMouseLeave={handleMouseLeave}
                className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
              >
                by style
              </button>
              <button
                ref={industryButtonRef}
                onMouseEnter={() => handleMouseEnter("industry")}
                onMouseLeave={handleMouseLeave}
                className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
              >
                by industry
              </button>
            </div>
          </div>

          {/* Right Side: Icons */}
          <div className="flex items-center space-x-1">
            <button className="p-2 hover:bg-gray-100 rounded-full transition">
              <ShoppingCart
                className="w-6 h-6 text-gray-900"
                strokeWidth={1.5}
              />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition">
              <Heart className="w-6 h-6 text-gray-900" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      {/* Mega Menu */}
      <div ref={menuRef} onMouseLeave={handleMenuMouseLeave}>
        <MegaMenu type="style" isOpen={activeMenu === "style"} />
        <MegaMenu type="industry" isOpen={activeMenu === "industry"} />
      </div>
    </nav>
  );
};

export default Navbar;
