import React from "react";
import { assets } from "../assets/assets/assets";

const Footer = () => {
  return (
    // Added py-4 to give the footer some vertical breathing room
    // Added border-t so it's clearly separated from the content above
    <div className="flex items-center justify-between gap-4 px-4 lg:px-44 py-6 border-t border-gray-100">
      {/* Brand Logo */}
      <img
        src="https://static-cse.canva.com/blob/1754191/tools-feature_logo-background-remover_hero_mobile.jpg"
        alt="logo"
        className="w-28 md:w-32"
      />

      <p className="flex-1 border-l border-gray-400 pl-4 text-sm text-white max-sm:hidden">
        All rights reserved &copy; {new Date().getFullYear()} | ABHISHEK
        MISHRA.com
      </p>

      {/* Social Icons */}
      <div className="flex gap-2.5">
        <img
          src={assets.linkedin_icon}
          alt="LinkedIn icon"
          className="w-9 cursor-pointer hover:scale-110 transition-all
          select-none"
        />
        <img
          src={assets.twitter_icon}
          alt="Twitter icon"
          className="w-9 cursor-pointer hover:scale-110 transition-all 
          select-none"
        />
      </div>
    </div>
  );
};

export default Footer;
