import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
// Service data
const services = [
  {
    id: "01",
    title: "Hotel Setup",
    description:
      "Complete planning and execution for hotels of all sizes, from design to operations.",
    icon: "🏨",
  },
  {
    id: "02",
    title: "Restaurant Setup",
    description:
      "Turnkey solutions for restaurants, including interior layout, kitchen setup, and menu planning.",
    icon: "🍽️",
  },
  {
    id: "03",
    title: "Resort Setup",
    description:
      "Customized resort planning for comfort, luxury, and operational efficiency.",
    icon: "🏝️",
  },
  {
    id: "04",
    title: "Café Planning",
    description:
      "Creative café design and setup that attracts customers and maximizes space.",
    icon: "☕",
  },
  {
    id: "05",
    title: "Banquet & Menu Planning",
    description:
      "Expert menu curation and banquet planning for memorable events.",
    icon: "🍴",
  },
  {
    id: "06",
    title: "Marketing & Promotion",
    description:
      "Proven strategies to grow your hospitality brand and reach more customers.",
    icon: "📢",
  },
];

const ServicesHome = () => {
  return (
    <section className="overflow-x-hidden bg-[#0d1f4d] py-24 px-6 md:px-12">
      {/* Heading */}
      <div className="max-w-7xl mx-auto mb-12 text-white md:flex md:items-center md:justify-between">
        <div>
          <p className="text-sm text-[#f57c34] font-semibold mb-2">OUR SERVICES</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Quality Service Is Our Guarantee
          </h2>
        </div>
        <Link to="/service">
  <button className="mt-4 md:mt-0 bg-[#f57c34] text-white px-6 py-3 rounded-md font-semibold flex items-center gap-2 hover:bg-[#d2691e] transition">
    <span>More Services</span>
  </button>
</Link>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {services.map((service) => (
          <div
            key={service.id}
            className="relative bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition"
          >
            {/* Number */}
            <span className="text-[#f57c34] font-bold text-xl">{service.id}</span>

            {/* Title */}
            <h3 className="text-[#0d1f4d] text-2xl font-semibold mt-2 mb-3">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 mb-4">{service.description}</p>

            {/* Arrow */}
            <FaArrowRight className="text-[#f57c34] mt-2" />

            {/* Icon in circle */}
            <div className="absolute -bottom-4 right-4 bg-white rounded-full p-3 shadow-lg flex items-center justify-center text-[#f57c34] text-xl">
              {service.icon}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesHome;
