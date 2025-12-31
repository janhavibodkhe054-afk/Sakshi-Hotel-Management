import React from "react";
import { FaGem, FaFileAlt, FaUsers } from "react-icons/fa";

const ExpertiseCards = () => {
  const cards = [
    {
      icon: <FaGem size={48} className="text-white animate-spin-slow" />,
      title: "Expertise",
      description:
        "Proven hospitality knowledge with hands-on industry experience.",
      bgColor: "bg-[#f57c34]",
      textColor: "text-white",
    },
    {
      icon: <FaFileAlt size={48} className="text-[#f57c34] animate-spin-slow" />,
      title: "Execution",
      description:
        "End-to-end setup support from planning to successful launch.",
      bgColor: "bg-white",
      textColor: "text-[#0d3b49]",
    },
    {
      icon: <FaUsers size={48} className="text-white animate-spin-slow" />,
      title: "Growth",
      description:
        "Smart strategies that help your hospitality business scale profitably.",
      bgColor: "bg-[#0d1f3f]",
      textColor: "text-white",
    },
  ];

  return (
    <div className=" overflow-x-hidden max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
      <div className="grid gap-6 sm:gap-8 md:grid-cols-3 mt-10 md:mt-20 relative z-20">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`flex flex-col items-center text-center p-6 sm:p-8 rounded-lg shadow-lg transition-transform hover:-translate-y-2 ${card.bgColor}`}
          >
            <div className="mb-4">{card.icon}</div>
            <h3 className={`text-lg sm:text-xl md:text-2xl font-bold mb-3 ${card.textColor}`}>
              {card.title}
            </h3>
            <p className={`text-sm sm:text-base md:text-lg mb-4 ${card.textColor}`}>
              {card.description}
            </p>
            <span className={`font-semibold text-sm sm:text-base cursor-pointer ${card.textColor}`}>
              Read More +
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpertiseCards;
