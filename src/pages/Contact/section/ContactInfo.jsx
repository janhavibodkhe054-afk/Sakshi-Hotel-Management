import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";

import ImgLocation from "../../../assets/images/service1.jpg";
import ImgCall from "../../../assets/images/service2.jpg";
import ImgEmail from "../../../assets/images/service4.jpg";

const ContactInfo = () => {
  return (
    <section className="bg-white py-24">
      <div className="container mx-auto px-6 md:px-16">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          {/* Location Card */}
          <div className="bg-white shadow-md hover:shadow-lg transition rounded-sm overflow-hidden">
            <img
              src={ImgLocation}
              alt="Location"
              className="w-full h-44 object-cover"
            />
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Location
              </h3>
              <div className="flex gap-3 text-gray-600 text-sm">
                <FaMapMarkerAlt className="text-orange-500 mt-1" />
                <p>[Your Office Address Here], India</p>
              </div>
            </div>
          </div>

          {/* Call + Business Hours Card */}
          <div className="bg-white shadow-md hover:shadow-lg transition rounded-sm overflow-hidden">
            <img
              src={ImgCall}
              alt="Call"
              className="w-full h-44 object-cover"
            />
            <div className="p-6 space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Call & Hours
              </h3>

              <div className="flex gap-3 text-gray-600 text-sm">
                <FaPhoneAlt className="text-orange-500 mt-1" />
                <p>(+91) 7499146009</p>
              </div>

              <div className="flex gap-3 text-gray-600 text-sm">
                <FaClock className="text-orange-500 mt-1" />
                <div>
                  <p>Mon – Sat: 9:00 AM – 6:00 PM</p>
                  <p className="text-xs text-gray-500">Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Email Card */}
          <div className="bg-white shadow-md hover:shadow-lg transition rounded-sm overflow-hidden">
            <img
              src={ImgEmail}
              alt="Email"
              className="w-full h-44 object-cover"
            />
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Email
              </h3>
              <div className="flex gap-3 text-gray-600 text-sm">
                <FaEnvelope className="text-orange-500 mt-1" />
                <p>info@sakshihospitality.com</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
