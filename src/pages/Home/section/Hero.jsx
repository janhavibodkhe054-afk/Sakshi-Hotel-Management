import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import slider1 from "../../../assets/images/slider1.jpg";
import slider2 from "../../../assets/images/slider2.jpg";
import slider3 from "../../../assets/images/slider3.jpg";

const slides = [
  {
    image: slider2,
    headline: "Your Trusted Partner in Hospitality Success",
    subheading:
      "Complete hotel, restaurant, and kitchen setup solutions. From boutique hotels to luxury resorts, we bring your vision to life.",
    cta: "Get Expert Consultation",
    path: "/contact",
  },
  {
    image: slider1,
    headline: "From Concept to Successful Operations",
    subheading:
      "We specialize in hotel setup, restaurant planning, café design, and resort development with practical industry expertise for seamless operations.",
    cta: "Explore Our Services",
    path: "/service",
  },
  {
    image: slider3,
    headline: "Build, Launch & Grow Your Hospitality Business",
    subheading:
      "Professional kitchen setup, banquet menu planning, and marketing strategies tailored for long-term hotel success and guest satisfaction.",
    cta: "Start Your Project Today",
    path: "/contact",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  // Auto slide every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent(current === slides.length - 1 ? 0 : current + 1);
  const prevSlide = () => setCurrent(current === 0 ? slides.length - 1 : current - 1);

  return (
    <div className="overflow-x-hidden relative w-full h-screen overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.headline}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-start px-5 sm:px-10 md:px-20 text-white">
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4 leading-tight">
              {slide.headline}
            </h1>
            <p className="text-sm sm:text-base md:text-lg mb-6 max-w-full sm:max-w-lg md:max-w-xl">
              {slide.subheading}
            </p>
            <button
              onClick={() => navigate(slide.path)}
              className="bg-[#f57c34] hover:bg-[#d96c2b] transition-colors text-white px-4 sm:px-6 py-2 sm:py-3 rounded-md font-semibold"
            >
              {slide.cta}
            </button>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-3 sm:left-5 transform -translate-y-1/2 bg-white/50 hover:bg-white/80 p-2 sm:p-3 rounded-full z-20"
      >
        &#10094;
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-3 sm:right-5 transform -translate-y-1/2 bg-white/50 hover:bg-white/80 p-2 sm:p-3 rounded-full z-20"
      >
        &#10095;
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 w-full flex justify-center space-x-2 sm:space-x-3 z-20">
        {slides.map((_, index) => (
          <span
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full cursor-pointer transition-colors ${
              index === current ? "bg-[#f57c34]" : "bg-white/50"
            }`}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default Hero;
