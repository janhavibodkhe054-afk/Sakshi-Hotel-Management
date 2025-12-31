import React from "react";

const OurProcess = () => {
  const processes = [
    {
      step: "01",
      title: "Consultation",
      desc: "We understand your vision, goals, and requirements to create a tailored plan.",
    },
    {
      step: "02",
      title: "Planning & Design",
      desc: "Detailed layouts, kitchen planning, and operational strategies are prepared for seamless execution.",
    },
    {
      step: "03",
      title: "Implementation",
      desc: "Complete setup and execution, ensuring high-quality standards and timely delivery.",
    },
    {
      step: "04",
      title: "Training & Support",
      desc: "Staff training, menu guidance, and operational support for smooth running.",
    },
    {
      step: "05",
      title: "Launch & Growth",
      desc: "Marketing strategies and growth plans to make your business thrive from day one.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-24 bg-white">
      {/* Heading */}
      <h2 className="text-3xl font-bold text-[#0b1d4d] mb-20 text-center">
        Our Process
      </h2>

      {/* Row 1 – First 3 cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
        {processes.slice(0, 3).map((item, index) => (
          <ProcessCard key={index} item={item} />
        ))}
      </div>

      {/* Row 2 – Last 2 cards centered */}
      <div className="flex justify-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl">
          {processes.slice(3).map((item, index) => (
            <ProcessCard key={index} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProcessCard = ({ item }) => {
  return (
    <div className=" overflow-x-hidden relative bg-gradient-to-br from-[#fef6f0] to-[#fff1e5] p-8 rounded-[2rem_1rem_2rem_1rem] shadow-lg hover:shadow-xl transition-all duration-300">
      {/* Step Circle */}
      <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-[#f26c3a] text-white font-bold px-6 py-3 rounded-full text-sm shadow-md">
        STEP {item.step}
      </div>

      {/* Decorative Leaf Shape */}
      <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#f26c3a]/20 rounded-full rotate-[45deg] pointer-events-none"></div>

      <h3 className="text-xl font-bold text-[#0b1d4d] mt-8 mb-4 text-center">
        {item.title}
      </h3>
      <p className="text-slate-600 text-sm leading-relaxed text-center">
        {item.desc}
      </p>
    </div>
  );
};

export default OurProcess;
