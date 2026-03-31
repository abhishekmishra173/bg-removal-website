import React, { useContext } from "react";
import { assets } from "../assets/assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
// Import a fallback icon from the library you already installed
import { FaUser } from "react-icons/fa";

const Navbar = () => {
  const { uToken, logout, userData } = useContext(AppContext);
  const navigate = useNavigate();

  // Safely grab the name, default to "User" if not available yet
  const userName = userData?.name || "User";
  // Get the first letter for the avatar
  const initial = userName.charAt(0).toUpperCase();

  return (
    <nav className="flex items-center justify-between py-5 px-4 sm:px-10 mb-10">
      <Link to="/">
        <img
          src="https://static-cse.canva.com/blob/1754191/tools-feature_logo-background-remover_hero_mobile.jpg"
          alt="Logo"
          className="w-32 sm:w-44 cursor-pointer"
        />
      </Link>

      <div>
        {uToken ? (
          <div className="flex items-center gap-2 sm:gap-3 group relative">
            <p className="text-slate-300 max-sm:hidden font-medium">
              Hi, <span className="text-white font-bold">{userName}</span>
            </p>

            {/* THE NEW BLUE CIRCLE AVATAR */}
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-700 transition-colors shadow-lg border border-blue-500">
              {userData?.name ? (
                // Shows "A" for Abhishek
                <span className="text-white font-bold text-lg">{initial}</span>
              ) : (
                // Fallback icon if no name is loaded
                <FaUser className="text-white text-lg" />
              )}
            </div>

            {/* Dropdown Menu */}
            <div className="absolute hidden group-hover:block top-full right-0 pt-3 z-50">
              <ul className="list-none m-0 p-2 bg-slate-900 text-white rounded-xl border border-slate-700 shadow-2xl min-w-[160px]">
                {userData?.email && (
                  <li className="px-4 py-2 border-b border-slate-800 text-xs text-slate-400 truncate">
                    {userData.email}
                  </li>
                )}
                <li
                  onClick={() => navigate("/profile")}
                  className="px-4 py-3 hover:bg-slate-800 cursor-pointer rounded-lg transition-all text-sm mt-1"
                >
                  My Profile
                </li>
                <li
                  onClick={logout}
                  className="px-4 py-3 hover:bg-red-900/30 text-red-400 cursor-pointer rounded-lg transition-all text-sm font-semibold"
                >
                  Logout
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-600 text-white px-8 py-2.5 rounded-full font-medium text-sm cursor-pointer hover:bg-blue-700 active:scale-95 transition-all shadow-lg"
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
