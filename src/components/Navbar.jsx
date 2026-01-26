import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg">
      <div className="flex justify-between items-center py-4 px-6 md:px-10">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="text-2xl md:text-3xl font-bold text-white group-hover:scale-110 transition-transform duration-200">
            🔍 MediaSearch
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-4 items-center">
          <Link
            to="/"
            className={`text-base font-semibold px-6 py-2.5 rounded-lg transition-all duration-200 ${
              isActive("/")
                ? "bg-white text-indigo-600 shadow-lg scale-105"
                : "bg-white/20 text-white hover:bg-white/30 active:scale-95"
            }`}
          >
            🔎 Search
          </Link>
          <Link
            to="/collection"
            className={`text-base font-semibold px-6 py-2.5 rounded-lg transition-all duration-200 ${
              isActive("/collection")
                ? "bg-white text-indigo-600 shadow-lg scale-105"
                : "bg-white/20 text-white hover:bg-white/30 active:scale-95"
            }`}
          >
            ⭐ Collection
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white text-2xl hover:scale-110 transition-transform duration-200 active:scale-95"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-gradient-to-b from-indigo-600 to-purple-600 border-t border-white/20 px-6 py-4 space-y-3 animate-in fade-in slide-in-from-top-2">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className={`block text-base font-semibold px-4 py-3 rounded-lg transition-all duration-200 ${
              isActive("/")
                ? "bg-white text-indigo-600 shadow-lg"
                : "bg-white/20 text-white hover:bg-white/30 active:scale-95"
            }`}
          >
            🔎 Search
          </Link>
          <Link
            to="/collection"
            onClick={() => setIsOpen(false)}
            className={`block text-base font-semibold px-4 py-3 rounded-lg transition-all duration-200 ${
              isActive("/collection")
                ? "bg-white text-indigo-600 shadow-lg"
                : "bg-white/20 text-white hover:bg-white/30 active:scale-95"
            }`}
          >
            ⭐ Collection
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
