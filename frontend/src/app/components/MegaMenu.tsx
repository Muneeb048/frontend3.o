"use client";

import React from "react";
import { MegaMenuProps, StyleCategory, IndustryCategory } from "@/app/types";
import { styleCategories, industryCategories } from "@/app/data/menuData";

const MegaMenu: React.FC<MegaMenuProps> = ({ type, isOpen }) => {
  const data = type === "style" ? styleCategories : industryCategories;

  return (
    <div
      className={`absolute left-0 right-0 top-full bg-white border-t border-gray-200 shadow-lg transition-all duration-300 ease-in-out ${
        isOpen
          ? "opacity-100 visible translate-y-0"
          : "opacity-0 invisible -translate-y-2"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div
          className={`grid ${
            data.length === 4 ? "grid-cols-4" : "grid-cols-3"
          } gap-8`}
        >
          {data.map((column, columnIndex) => (
            <div key={columnIndex} className="space-y-4">
              {column.map((item, itemIndex) => (
                <div key={itemIndex}>
                  <span className="text-gray-900 hover:text-gray-600 cursor-pointer text-sm transition-colors">
                    {type === "style"
                      ? (item as StyleCategory).name
                      : (item as IndustryCategory).mainCategory}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MegaMenu;
