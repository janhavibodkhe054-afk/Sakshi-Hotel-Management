import React, { useState, useEffect } from "react";

const testimonials = [
  {
    title: "A Lot Of Love For Them, Thanks!",
    highlight: "Thanks!",
    text:
      "Sakshi Hotel Management helped us plan and launch our restaurant flawlessly. From kitchen layout to staff training, everything was handled professionally and on time.",
    name: "Rohit Sharma",
    role: "Hotel Owner"
  },
  {
    title: "It Is So Great, Awesome!",
    highlight: "Awesome!",
    text:
      "Their consultancy transformed our hotel operations. The team provided expert guidance, improved efficiency, and helped us achieve better guest satisfaction.",
    name: "Anita Deshmukh",
    role: "Resort Manager"
  },
  {
    title: "Highly Professional & Reliable!",
    highlight: "Reliable!",
    text:
      "From concept to execution, Sakshi Hotel Management delivered beyond expectations. A trustworthy partner for hospitality success.",
    name: "Vikram Joshi",
    role: "Restaurant Founder"
  }
];

const Testimonial = () => {
  const [active, setActive] = useState(0);

  // 🔁 Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) =>
        prev === testimonials.length - 1 ? 0 : prev + 1
      );
    }, 5000); // 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="overflow-x-hidden bg-white pb-24 pt-20 px-6">
      <div className="max-w-7xl mx-auto text-center">

        {/* Section Header */}
        <p className="text-sm tracking-widest text-[#0b1d4d] font-semibold mb-3">
          TESTIMONIALS
        </p>

        <h2 className="text-4xl font-bold text-[#0b1d4d] mb-6">
          What Our Customers Say
        </h2>

        <p className="text-slate-500 max-w-2xl mx-auto mb-20">
          Trusted by hotel owners, restaurant founders, and hospitality
          professionals for delivering excellence in every project.
        </p>

        {/* Slider */}
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${active * 100}%)` }}
          >
            {testimonials.map((item, index) => (
              <div
                key={index}
                className="min-w-full flex justify-center gap-10 px-4"
              >
                <TestimonialCard item={item} />
                <TestimonialCard item={item} />
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-3 h-3 rounded-full transition ${
                active === i
                  ? "bg-orange-500 ring-4 ring-orange-200"
                  : "bg-orange-300"
              }`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
};

const TestimonialCard = ({ item }) => (
  <div className="relative bg-white shadow-xl rounded-lg p-10 max-w-xl text-left">

    {/* Quote Box */}
    <div className="absolute -bottom-6 left-10 bg-orange-500 w-20 h-16 flex items-center justify-center">
      <span className="text-white text-5xl font-bold">“</span>
    </div>

    <h3 className="text-xl font-bold text-[#0b1d4d] mb-4">
      {item.title.replace(item.highlight, "")}
      <span className="text-orange-500">{item.highlight}</span>
    </h3>

    <p className="text-slate-600 leading-relaxed mb-8">
      {item.text}
    </p>

    <div className="text-right">
      <p className="font-bold text-[#0b1d4d]">{item.name}</p>
      <p className="text-slate-500 text-sm">{item.role}</p>
    </div>
  </div>
);

export default Testimonial;
