import React from "react";
import HeroImage from "../../../assets/images/service2.jpg"
import { Link } from "react-router-dom";

const HeroProcess = () => {
  return (
    <section className="relative w-full h-[300px] md:h-[400px]">
      {/* Background Image */}
      <img
        src={HeroImage}
        alt="About Hero"
        className="w-full h-full object-cover brightness-75"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b1d4d]/80 via-transparent to-transparent"></div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-16 text-white">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">Our Process</h1>
        <nav className="flex items-center gap-2 text-sm md:text-base text-white/80">
          <Link
            to="/"
            className="hover:underline cursor-pointer"
          >
            Home
          </Link>
          <span>→</span>
          <span>Our Process</span>
        </nav>
      </div>
    </section>
  );
};

export default HeroProcess;
