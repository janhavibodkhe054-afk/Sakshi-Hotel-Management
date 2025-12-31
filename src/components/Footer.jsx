import React from "react";
import { Link } from "react-router-dom"; // use only if using react-router
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaPinterestP,
  FaYoutube
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="overflow-x-hidden relative bg-gradient-to-br from-[#0b1d4d] to-[#061538] text-white overflow-hidden">
      
      {/* Decorative background shapes */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_left,#ffffff20,transparent_40%)]"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-12"> {/* Reduced py from 20 to 12 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          
          {/* Brand */}
          <div>
            <h2 className="text-4xl font-bold mb-6">Sakshi Hospitality</h2>
            <p className="text-slate-300 leading-relaxed mb-6">
              We’d love to hear from you! Whether you’re looking for expert hospitality consultation, want to discuss a project, or have any questions, our team is here to help.
            </p>

            <p className="font-semibold mb-3">Follow Us:</p>
            <div className="flex gap-4 text-lg">
              <FaFacebookF className="hover:text-orange-400 cursor-pointer" />
              <FaTwitter className="hover:text-orange-400 cursor-pointer" />
              <FaInstagram className="hover:text-orange-400 cursor-pointer" />
              <FaPinterestP className="hover:text-orange-400 cursor-pointer" />
              <FaYoutube className="hover:text-orange-400 cursor-pointer" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3 text-slate-300">
              {[
                { name: "Home", path: "/" },
                { name: "About", path: "/about" },
                { name: "Services", path: "/services" },
                { name: "Why Choose Us", path: "/why-choose-us" },
                { name: "Process", path: "/process" },
                { name: "Contact", path: "/contact" }
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                  <Link
                    to={item.path}
                    className="hover:text-orange-400"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6">Contact Us</h3>
            <ul className="space-y-3 text-slate-300">
              <li>
                <span className="font-semibold text-white">Phone:</span> (+91) 7499146009
              </li>
              <li>
                <span className="font-semibold text-white">Email:</span> info@sakshihospitality.com
              </li>
              <li>
                <span className="font-semibold text-white">Address:</span> [Your Office Address Here], India
              </li>
              <li>
                <span className="font-semibold text-white">Business Hours:</span> Mon – Sat: 9:00 AM – 6:00 PM
              </li>
              <li>
                <span className="font-semibold text-white">Sunday:</span> Closed
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/20 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">
            Copyright Sakshi Hospitality. Designed By HiBootstrap
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
