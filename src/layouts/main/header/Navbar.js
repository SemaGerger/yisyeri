import React, { useState } from "react";
import { NavLink } from "react-router-dom";

import siteConfig from "../../../config/siteConfig";

const getNavLinkClassName = ({ isActive }) =>
  `relative border-b-2 py-1 text-lg font-medium whitespace-nowrap transition-colors duration-300 ${
    isActive
      ? "border-green-600 text-green-700"
      : "border-transparent text-gray-700 hover:border-green-300 hover:text-green-700"
  }`;

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="hidden xl:flex col-start-2 items-center justify-self-center gap-5 2xl:gap-6">
          {siteConfig.NAVLINKS.map((link) => (
            <NavLink
              key={link.TO}
              to={link.TO}
              end={link.TO === "/"}
              className={getNavLinkClassName}
            >
              {link.NAME}
            </NavLink>
          ))}
      </nav>

      {/* Hamburger */}
      <div className="xl:hidden col-start-3 flex items-center justify-self-end">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={isMobileMenuOpen}
          className="text-gray-700 focus:outline-none"
        >
          {isMobileMenuOpen ? (
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg px-6 py-6 flex flex-col items-start space-y-4 xl:hidden animate-fadeIn z-40">
          <nav className="flex flex-col space-y-4 items-start pl-4 w-full">
            {siteConfig.NAVLINKS.map((link) => (
              <NavLink
                key={link.TO}
                to={link.TO}
                end={link.TO === "/"}
                onClick={handleLinkClick}
                className={getNavLinkClassName}
              >
                {link.NAME}
              </NavLink>
            ))}
          </nav>

          {/* Divider */}
          <div className="w-full h-px bg-gray-200"></div>

          {/* CTA Button */}
          <a
            href={siteConfig.CTAURL}
            className="bg-green-600 hover:bg-green-700 text-white focus:ring-green-500 px-4 py-2 sm:px-8 sm:py-3 rounded-lg shadow-lg transform hover:-translate-y-1 hover:scale-105 flex items-center justify-center gap-2 text-sm sm:text-base"
            target="_blank"
            rel="noopener noreferrer"
          >
            {siteConfig.CTATEXT}
          </a>

          <img
            src={siteConfig.COP31_LOGO}
            alt="COP31 Türkiye Antalya"
            className="h-12 w-auto max-w-full object-contain self-center"
          />

          {/* Belediye Logo */}
          <div className="flex justify-center w-full pt-4 border-t border-gray-100">
            <a
              href={siteConfig.BELEDIYE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2"
            >
              <img
                src={siteConfig.LOGO2}
                alt={siteConfig.BELEDIYE_NAME}
                className="h-12"
              />
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
