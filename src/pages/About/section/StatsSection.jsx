import React, { useEffect, useState } from "react";

const statsData = [
  { number: 20, text: "Years of Combined Experience" },
  { number: 500, text: "Successful Hotel & Restaurant Projects" },
  { number: 300, text: "Satisfied Clients" },
  { number: 100, text: "Customer Satisfaction" },
];

const Counter = ({ number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = number;
    const duration = 2000; // 2 seconds
    const increment = end / (duration / 30);

    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(counter);
      }
      setCount(Math.floor(start));
    }, 30);

    return () => clearInterval(counter);
  }, [number]);

  return <span className="text-4xl md:text-5xl font-bold text-orange-500">{count}+</span>;
};

const StatsSection = () => {
  return (
    <section className="bg-[#0f2156] py-16 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-16 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
        {statsData.map((item, index) => (
          <div key={index} className="flex flex-col items-center md:items-start">
            <Counter number={item.number} />
            <p className="text-white text-sm md:text-base mt-2">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
