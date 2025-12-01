"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";
import { FooterColumn as FooterColumnType } from "@/app/types/footer";

interface FooterColumnProps {
  column: FooterColumnType;
}

export const FooterColumn: React.FC<FooterColumnProps> = ({ column }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col">
      {/* Title: on mobile act as a toggle, on lg show static title */}
      <div className="flex items-center justify-between lg:block">
        <h3 className="text-white text-lg font-semibold mb-2">
          {column.title}
        </h3>

        {/* Toggle button only visible on small screens */}
        <button
          className="lg:hidden flex items-center justify-center p-2 rounded-md text-gray-300 hover:text-white"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={`footer-col-${column.title
            .replace(/\s+/g, "-")
            .toLowerCase()}`}
        >
          {open ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          <span className="sr-only">Toggle {column.title}</span>
        </button>
      </div>

      {/* Links: visible always on lg, toggle on smaller screens */}
      <ul
        id={`footer-col-${column.title.replace(/\s+/g, "-").toLowerCase()}`}
        className={`flex flex-col gap-2 ${open ? "block" : "hidden"} lg:block`}
      >
        {column.links.map((link, index) => (
          <li key={index}>
            <Link
              href={link.href}
              className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
