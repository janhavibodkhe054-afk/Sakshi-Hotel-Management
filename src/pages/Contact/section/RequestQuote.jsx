import React from "react";
import { FaUser, FaEnvelope, FaPhoneAlt, FaPen } from "react-icons/fa";

import QuoteImg from "../../../assets/images/about2.jpg"; // replace with your image

const RequestQuote = () => {
  return (
    <>
      {/* Request Quote Section */}
      <section className="bg-white py-10">
        <div className="container mx-auto px-6 md:px-16">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Request A <span className="text-orange-500">Quote</span>
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-stretch">
            {/* Form */}
            <div className="bg-white shadow-md p-10 rounded-md">
              <form className="space-y-6">
                {/* Name */}
                <div className="flex items-center border rounded-md px-4 py-3">
                  <FaUser className="text-gray-400 mr-3" />
                  <input
                    type="text"
                    placeholder="Name*"
                    className="w-full outline-none text-sm"
                  />
                </div>

                {/* Email */}
                <div className="flex items-center border rounded-md px-4 py-3">
                  <FaEnvelope className="text-gray-400 mr-3" />
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full outline-none text-sm"
                  />
                </div>

                {/* Phone */}
                <div className="flex items-center border rounded-md px-4 py-3">
                  <FaPhoneAlt className="text-gray-400 mr-3" />
                  <input
                    type="text"
                    placeholder="Phone"
                    className="w-full outline-none text-sm"
                  />
                </div>

                {/* Message */}
                <textarea
                  rows="5"
                  placeholder="Write message"
                  className="w-full border rounded-md px-4 py-3 text-sm outline-none resize-none"
                ></textarea>

                {/* Checkbox */}
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <input type="checkbox" />
                  <span>
                    Accept{" "}
                    <span className="text-orange-500 cursor-pointer">
                      Terms of Services
                    </span>{" "}
                    and{" "}
                    <span className="text-orange-500 cursor-pointer">
                      Privacy Policy
                    </span>
                  </span>
                </div>

                {/* Button */}
                <a
                  href="https://wa.me/917499146009" // number without + and country code included
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block text-center bg-[#1c3264] text-white px-8 py-3 rounded-md font-semibold hover:bg-blue-700 transition"
                >
                  Send Message
                </a>
              </form>
            </div>

            {/* Image */}
            <div className="relative rounded-md overflow-hidden shadow-md">
              <img
                src={QuoteImg}
                alt="Quote"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-white">
        <div className="w-full h-[450px]">
          <iframe
            title="Sakshi Hospitality Location"
            src="https://www.google.com/maps?q=India&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            allowFullScreen
          ></iframe>
        </div>
      </section>
    </>
  );
};

export default RequestQuote;
