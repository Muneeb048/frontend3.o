"use client";

import React, { Suspense, lazy } from "react";
import { footerData } from "@/app/data/footerdata";
import { FooterSkeleton } from "./FooterSkeleton";

const FooterColumn = lazy(() =>
  import("./FooterColumn").then((module) => ({ default: module.FooterColumn }))
);
const Contact = lazy(() =>
  import("./Contact").then((module) => ({ default: module.Contact }))
);
const Newsletter = lazy(() =>
  import("./Newsletter").then((module) => ({ default: module.Newsletter }))
);

export const Footer: React.FC = () => {
  return (
    <Suspense fallback={<FooterSkeleton />}>
      <footer className="bg-[#21262C] py-12 px-50">
        <div className="container mx-auto max-w-7xl">
          {/* Main Grid - 3 columns on large screens */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-6 mb-8">
            {/* First row - Products and Search Tools */}
            <FooterColumn column={footerData.columns[0]} />
            <FooterColumn column={footerData.columns[1]} />

            {/* Contact section on large screens takes the 3rd column of first row */}
            <div className="hidden lg:block">
              <Contact
                contact={footerData.contact}
                socialLinks={footerData.socialLinks}
              />
            </div>

            {/* Second row - Academy and Company */}
            <FooterColumn column={footerData.columns[2]} />
            <FooterColumn column={footerData.columns[3]} />

            {/* Newsletter section on large screens takes the 3rd column of second row */}
            <div className="hidden lg:block">
              <Newsletter />
            </div>

            {/* Contact and Newsletter for mobile/tablet - shown after all columns */}
            <div className="lg:hidden">
              <Contact
                contact={footerData.contact}
                socialLinks={footerData.socialLinks}
              />
            </div>
            <div className="lg:hidden">
              <Newsletter />
            </div>
          </div>

          {/* Copyright section */}
          <div className="">
            <p className="text-white text-sm text-center mr-67">
              {footerData.copyright}
            </p>
          </div>
        </div>
      </footer>
    </Suspense>
  );
};

export default Footer;
