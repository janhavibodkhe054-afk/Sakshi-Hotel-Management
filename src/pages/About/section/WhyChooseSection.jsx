import React from "react";
import ApproachImg from "../../../assets/images/wedo3.jpg";
import WhyChooseImg from "../../../assets/images/wedo4.jpg";

const WhyChooseSection = () => {
  return (
    <section className="relative bg-white py-24 overflow-hidden">
      {/* Left Vertical Accent */}
      <div className="absolute left-0 top-0 h-full w-2 bg-orange-500"></div>

      {/* Background Image Layer */}
      <div className="absolute inset-0">
        <img
          src={WhyChooseImg}
          alt="Hospitality Consulting"
          className="w-full h-full object-cover opacity-10"
        />
      </div>

      <div className="relative container mx-auto px-6 md:px-16 space-y-32">
        {/* WHY CHOOSE US */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div className="space-y-8">
            <span className="text-orange-500 uppercase tracking-widest text-sm font-semibold">
              Why Choose Us
            </span>

            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Experience that <br />
              builds <span className="text-orange-500">successful hospitality</span>
            </h2>

            <p className="text-gray-700 text-lg leading-relaxed">
              With years of combined experience, we deliver practical solutions,
              expert guidance, and hands-on support at every stage. Our focus is
              on creating spaces that are not only operationally efficient but
              also truly memorable for your guests.
            </p>
          </div>

          {/* Image with Offset */}
          <div className="relative">
            <img
              src={WhyChooseImg}
              alt="Why Choose Us"
              className="w-full h-[420px] object-cover rounded-none shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-4 border-orange-500"></div>
          </div>
        </div>

        {/* OUR APPROACH */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image First */}
          <div className="relative">
            <img
              src={ApproachImg}
              alt="Our Approach"
              className="w-full h-[420px] object-cover rounded-none shadow-2xl"
            />
            <div className="absolute -top-6 -right-6 w-40 h-40 bg-orange-500 opacity-10"></div>
          </div>

          {/* Text */}
          <div className="space-y-8">
            <span className="text-orange-500 uppercase tracking-widest text-sm font-semibold">
              Our Approach
            </span>

            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              From vision <br />
              to <span className="text-orange-500">flawless execution</span>
            </h2>

            <p className="text-gray-700 text-lg leading-relaxed">
              We believe in understanding your vision, meticulous planning,
              seamless execution, and continuous support. Every project is
              handled with care, professionalism, and a strong commitment to
              excellence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
