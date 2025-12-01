import React from "react";

export const FooterSkeleton: React.FC = () => {
  return (
    <footer className="bg-[#2c3e50] py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 mb-12">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="flex flex-col space-y-4 animate-pulse">
              <div className="h-6 bg-gray-600 rounded w-32 mb-2"></div>
              {[...Array(6)].map((_, linkIndex) => (
                <div
                  key={linkIndex}
                  className="h-4 bg-gray-700 rounded"
                  style={{ width: `${Math.random() * 40 + 60}%` }}
                ></div>
              ))}
            </div>
          ))}
        </div>

        <div className="border-t border-gray-600 pt-8">
          <div className="h-4 bg-gray-700 rounded w-3/4 mx-auto animate-pulse"></div>
        </div>
      </div>
    </footer>
  );
};
