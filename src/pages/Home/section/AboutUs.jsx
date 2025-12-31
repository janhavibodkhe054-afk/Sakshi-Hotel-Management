import React from "react";
import { Link } from "react-router-dom";
import Aboutimg from "../../../assets/images/abouthome.jpg"; // replace with your local image path
import CountUp from "react-countup";

const AboutUs = () => {
  const counters = [
    { number: 20, label: "Years of Combined Experience" },
    { number: 500, label: "Successful Hotel & Restaurant Projects" },
    { number: 300, label: "Satisfied Clients" },
    { number: 100, label: "Customer Satisfaction (%)" },
  ];

  return (
    <section className="overflow-x-hidden max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-20 sm:py-24 md:py-32 flex flex-col gap-12">
      {/* Left + Right Content */}
      <div className="flex flex-col md:flex-row items-center gap-8">
        {/* Left Content */}
        <div className="md:w-1/2 flex flex-col gap-4">
          <p className="text-sm sm:text-base text-[#0d3b49] font-semibold">ABOUT US</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0d3b49] leading-snug">
            We Believe In Quality Providing As Best
          </h2>
          <p className="text-gray-700 text-sm sm:text-base md:text-lg">
            Sakshi Hotel Management is a professional hospitality consulting firm dedicated to building successful hotels, restaurants, cafés, and resorts. Since 2020, we have been helping hospitality businesses with complete setup solutions, kitchen planning, menu development, and marketing support.
          </p>
          <p className="text-gray-700 text-sm sm:text-base md:text-lg">
            With practical industry experience and a result-driven approach, we focus on quality execution, operational efficiency, and long-term growth for every project we handle.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mt-4">
            <div className="flex items-center gap-2 text-[#f57c34]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 sm:h-6 sm:w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span className="text-sm sm:text-base">Call For Services</span>
            </div>
            <span className="text-[#f57c34] font-bold text-sm sm:text-base">
              (+91) 7499146009
            </span>
          </div>

          <Link to="/about" className="mt-4 sm:mt-6">
            <button className="bg-[#f57c34] text-white px-4 sm:px-6 py-2 sm:py-3 rounded-md font-semibold hover:bg-[#d2691e] transition w-full sm:w-auto">
              Learn More
            </button>
          </Link>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2 relative flex flex-col gap-4 w-full">
          <img
            src={Aboutimg}
            alt="About us"
            className="rounded-lg shadow-lg w-full h-auto object-cover"
          />
        </div>
      </div>

      {/* Counters Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center mt-12">
        {counters.map((counter, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <span className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#f57c34]">
              <CountUp
                end={counter.number}
                duration={3}
                suffix={counter.label.includes("%") ? "%" : "+"}
              />
            </span>
            <p className="mt-2 text-sm sm:text-base md:text-lg text-[#0d3b49] font-semibold">
              {counter.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutUs;
