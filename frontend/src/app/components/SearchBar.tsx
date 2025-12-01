"use client";

import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

export default function SearchBar() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="bg-linear-to-r from-purple-600 via-purple-500 to-fuchsia-500 pt-2 pb-4">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-100 rounded-full px-3 py-2">
          <div className="rounded-full bg-gray-200 flex items-center px-6 py-2 shadow-md">
            <Search className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
            <input
              type="text"
              placeholder="search business names"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1  text-center outline-none bg-transparent text-gray-700 placeholder-gray-500"
            />
            <button className="p-2 hover:bg-gray-200 rounded-full transition shrink-0">
              <SlidersHorizontal className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
