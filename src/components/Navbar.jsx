import React, { useState } from "react";
import {
  FaPhoneAlt,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaPinterestP,
  FaYoutube,
  FaWhatsapp,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/service" },
    { name: "Why choose Us", path: "/whychoose" },
    { name: "Process", path: "/process" },
    { name: "Contact", path: "/contact" },
  ];

  const phoneNumber = "+917499146009";

  return (
    <header className="overflow-x-hidden w-full fixed top-0 left-0 z-50">
      {/* Top Bar */}
      <div className="bg-[#1c3264] text-white text-sm flex flex-col md:flex-row justify-between items-center px-4 md:px-6 py-2 gap-2 md:gap-0">
        <div className="flex items-center text-center md:text-left">
          <span>Welcome to Sakshi Hotel</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:space-x-4 space-y-2 md:space-y-0 text-center md:text-left">
          <span>[Your Office Address Here], India</span>
          <div className="flex justify-center md:justify-start space-x-2">
            <FaFacebookF className="hover:text-[#f57c34] cursor-pointer" />
            <FaTwitter className="hover:text-[#f57c34] cursor-pointer" />
            <FaInstagram className="hover:text-[#f57c34] cursor-pointer" />
            <FaPinterestP className="hover:text-[#f57c34] cursor-pointer" />
            <FaYoutube className="hover:text-[#f57c34] cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white shadow-md px-4 md:px-6 py-4 flex justify-between items-center relative">
        {/* Logo */}
        <div className="text-2xl font-bold text-[#1c3264] truncate max-w-[70%] md:max-w-full">
          Sakshi Hotel Management
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-6 text-[#1c3264] font-medium">
          {navLinks.map((link, index) => (
            <li key={index}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  isActive
                    ? "text-[#f57c34] font-semibold"
                    : "hover:text-[#f57c34] transition-colors"
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop Call & WhatsApp */}
        <div className="hidden md:flex items-center space-x-4">
          <a
            href={`tel:${phoneNumber}`}
            className="flex items-center space-x-2 bg-[#f57c34] text-white px-4 py-2 rounded-md hover:bg-[#d96c2b] transition-colors"
          >
            <FaPhoneAlt />
            <span>Call Us</span>
          </a>
          <a
            href={`https://wa.me/${phoneNumber.replace("+", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-[#25D366] text-white px-4 py-2 rounded-md hover:bg-[#1ebe5c] transition-colors"
          >
            <FaWhatsapp />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden z-50 flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-md hover:bg-gray-200 transition-colors"
          >
            {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Menu Partial Height */}
        <div
          className={`absolute top-full left-0 w-full bg-white shadow-md overflow-hidden transition-all duration-300 md:hidden ${
            mobileMenuOpen ? "max-h-[400px] py-4" : "max-h-0"
          }`}
        >
          <ul className="flex flex-col space-y-2 px-4">
            {navLinks.map((link, index) => (
              <li key={index}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    isActive
                      ? "block py-2 text-[#f57c34] font-semibold"
                      : "block py-2 hover:text-[#f57c34] transition-colors"
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </NavLink>
              </li>
            ))}

            {/* Mobile Call & WhatsApp Buttons */}
            <div className="flex flex-col space-y-2 mt-2 px-2">
              <a
                href={`tel:${phoneNumber}`}
                className="flex items-center justify-center space-x-2 py-2 px-4 bg-[#f57c34] text-white rounded-md hover:bg-[#d96c2b] transition-colors"
              >
                <FaPhoneAlt />
                <span>Call Us</span>
              </a>
              <a
                href={`https://wa.me/${phoneNumber.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 py-2 px-4 bg-[#25D366] text-white rounded-md hover:bg-[#1ebe5c] transition-colors"
              >
                <FaWhatsapp />
                <span>WhatsApp</span>
              </a>
            </div>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
