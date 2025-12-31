import React from "react";
import Image1 from "../../../assets/images/Abou1.jpg";
import Image2 from "../../../assets/images/about2.jpg";
import Image3 from "../../../assets/images/about3.jpg";
import { Link } from "react-router-dom";

const WhoWeAre = () => {
  return (
    <section className="py-28 bg-white">
      <div className="container mx-auto px-6 md:px-16 flex flex-col md:flex-row items-center gap-12">
        {/* Left - Images */}
        <div className="relative w-full md:w-1/2 flex justify-center items-center">
          <div className="grid grid-cols-2 grid-rows-2 gap-4">
            {/* Top-left */}
            <img
              src={Image1}
              alt="Worker 1"
              className="w-48 h-48 md:w-56 md:h-56 object-cover rounded-lg"
            />
            {/* Top-right */}
            <img
              src={Image2}
              alt="Worker 2"
              className="w-48 h-48 md:w-56 md:h-56 object-cover rounded-lg"
            />
            {/* Bottom - Big Image */}
            <img
              src={Image3}
              alt="Worker 3"
              className="col-span-2 w-full h-64 md:h-72 object-cover rounded-lg"
            />
          </div>

          {/* Center Badge */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-900 text-white rounded-full w-24 h-24 flex flex-col items-center justify-center text-center font-bold shadow-lg">
            <span className="text-xl">About</span>
            <span className="text-sm">Us</span>
          </div>
        </div>

        {/* Right - Content */}
        <div className="w-full md:w-1/2 space-y-6">
          <p className="text-sm text-orange-500 tracking-widest">ABOUT US</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            We Believe In Quality Providing As Best
          </h2>
          <p className="text-gray-700">
            Sakshi Hotel Management is a premier hospitality consulting firm committed to helping hotels, restaurants, cafés, and resorts succeed. Since 2020, we have combined industry expertise with practical solutions to deliver high-quality setups and operational efficiency.
          </p>

          {/* Features */}
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="text-orange-500 text-2xl">
                <i className="fa-solid fa-certificate"></i>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Expert Hotel Consultants</h4>
                <p className="text-gray-600 text-sm">
                  Our team provides professional guidance for hotel setup, design, and operations, ensuring your property meets international standards and delivers exceptional guest experiences.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-orange-500 text-2xl">
                <i className="fa-solid fa-bed"></i>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Luxury Interior Design</h4>
                <p className="text-gray-600 text-sm">
                  Our designers craft elegant and functional hotel interiors, creating spaces that are visually appealing, comfortable, and tailored to your brand identity.
                </p>
              </div>
            </div>
          </div>

          {/* Button */}
          <div className="flex gap-4 mt-6">
            <Link to="/contact">
  <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-md font-semibold">
    Learn More
  </button>
</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
