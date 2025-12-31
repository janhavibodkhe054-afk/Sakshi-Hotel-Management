import React from "react";
import {
  FaCheckCircle,
  FaProjectDiagram,
  FaUserCog,
  FaCogs,
  FaSmile,
} from "react-icons/fa";

// 👉 replace with your own image
import CenterImage from "../../../assets/images/service1.jpg";

const reasons = [
  {
    title: "Expertise You Can Trust",
    desc: "Years of hands-on hospitality experience delivering practical, result-driven solutions.",
    icon: <FaCheckCircle />,
  },
  {
    title: "End-to-End Solutions",
    desc: "From concept and planning to setup and operational support — all under one roof.",
    icon: <FaProjectDiagram />,
  },
  {
    title: "Customized Approach",
    desc: "Every project is tailored to your vision, goals, and budget — never one-size-fits-all.",
    icon: <FaUserCog />,
  },
  {
    title: "Quality & Efficiency",
    desc: "High-quality execution with smooth workflows for long-term operational success.",
    icon: <FaCogs />,
  },
  {
    title: "Customer Satisfaction",
    desc: "We stay involved even after launch to help your business grow and thrive.",
    icon: <FaSmile />,
  },
];

const WhyChooseCards = () => {
  return (
    <section className="relative bg-white py-32 overflow-hidden">
      {/* Soft Decorative Shapes */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-orange-100 rounded-full blur-3xl opacity-60"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-50"></div>

      <div className="relative container mx-auto px-6 md:px-16">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Why Choose <span className="text-orange-500">Us</span>
          </h2>
          <p className="mt-6 text-gray-600 text-lg">
            We don’t just design hospitality spaces — we build systems that work,
            scale, and succeed.
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid lg:grid-cols-3 gap-20 items-center">
          {/* Left Reasons */}
          <div className="space-y-14">
            {reasons.slice(0, 2).map((item, i) => (
              <ReasonItem key={i} item={item} align="right" />
            ))}
          </div>

          {/* Center Image */}
          <div className="relative flex justify-center">
            <div className="relative w-[320px] h-[420px] rounded-[40px] overflow-hidden shadow-2xl">
              <img
                src={CenterImage}
                alt="Hospitality"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Soft Ring */}
            <div className="absolute inset-0 rounded-full border border-orange-300/40 scale-125"></div>
          </div>

          {/* Right Reasons */}
          <div className="space-y-14">
            {reasons.slice(2).map((item, i) => (
              <ReasonItem key={i} item={item} align="left" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ReasonItem = ({ item, align }) => {
  return (
    <div
      className={`group flex gap-5 items-start ${
        align === "right" ? "lg:flex-row-reverse text-right" : ""
      }`}
    >
      {/* Icon */}
      <div className="relative">
        <div
          className="w-14 h-14 rounded-full bg-orange-50 border border-orange-200
                     flex items-center justify-center text-orange-500 text-xl
                     transition-all duration-500
                     group-hover:bg-orange-500 group-hover:text-white group-hover:rotate-12"
        >
          {item.icon}
        </div>

        {/* Hover Beam */}
        <div className="absolute top-full left-1/2 w-px h-0 bg-orange-400 transition-all duration-500 group-hover:h-10"></div>
      </div>

      {/* Text */}
      <div className="max-w-sm">
        <h3 className="text-xl font-semibold text-gray-900 group-hover:text-orange-500 transition">
          {item.title}
        </h3>
        <p className="mt-2 text-gray-600 text-sm leading-relaxed">
          {item.desc}
        </p>
      </div>
    </div>
  );
};

export default WhyChooseCards;
