import React from "react";

const visionMissionData = [
  {
    title: "Our Mission",
    content:
      "To provide end-to-end hospitality solutions that transform ideas into thriving businesses, ensuring operational excellence, customer satisfaction, and sustainable growth.",
  },
  {
    title: "Our Vision",
    content:
      "To be the most trusted partner for hospitality businesses across India, known for innovation, reliability, and professional excellence.",
  },
];

const VisionMission = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 md:px-16 text-center">
        <p className="text-sm text-orange-500 tracking-widest">ABOUT US</p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
          Our Mission & Vision
        </h2>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          We are committed to delivering exceptional services and solutions that drive success in the hospitality industry.
        </p>

        {/* Cards */}
        <div className="mt-12 flex flex-col md:flex-row gap-8 justify-center items-stretch">
          {visionMissionData.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 flex-1 flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 rounded-full bg-orange-100 flex items-center justify-center mb-4 text-orange-500 text-2xl font-bold">
                {item.title.split(" ")[1].charAt(0)}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VisionMission;
