import React from "react";
import {
  FaHotel,
  FaUtensils,
  FaUmbrellaBeach,
  FaCoffee,
  FaGlassCheers,
  FaBullhorn,
  FaArrowRight,
} from "react-icons/fa";
import Service3 from "../../../assets/images/service4.jpg"

const services = [
  {
    id: "01",
    title: "Hotel Setup",
    desc: "We provide end-to-end solutions for hotel setup, including architectural planning, interior design, operational layout, and kitchen infrastructure.",
    icon: <FaHotel />,
    bgImage: Service3,
  },
  {
    id: "02",
    title: "Restaurant Setup",
    desc: "From concept to launch, we handle complete restaurant setup including layout, kitchen planning, menu development, and training.",
    icon: <FaUtensils />,
    bgImage: Service3,
  },
  {
    id: "03",
    title: "Resort Setup",
    desc: "Our resort setup services focus on comfort, luxury, amenities planning, and operational efficiency.",
    icon: <FaUmbrellaBeach />,
    bgImage: Service3,
  },
  {
    id: "04",
    title: "Café Planning",
    desc: "We design cafés that are aesthetically pleasing and operationally efficient to attract and retain customers.",
    icon: <FaCoffee />,
    bgImage: Service3,
  },
  {
    id: "05",
    title: "Banquet & Menu Planning",
    desc: "Bespoke banquet setups and menus for weddings, corporate events, and special occasions.",
    icon: <FaGlassCheers />,
    bgImage: Service3,
  },
  {
    id: "06",
    title: "Marketing & Promotion",
    desc: "Marketing solutions including social media campaigns, branding strategies, and promotional activities.",
    icon: <FaBullhorn />,
    bgImage: Service3,
  },
];

const OurServices = () => {
  return (
    <section className="bg-gray-50 py-24">
      <div className="container mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div
  key={index}
  className="group relative bg-white p-10 pb-16 shadow-lg transition-all duration-500 hover:shadow-2xl"
>

              {/* Hover Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ backgroundImage: `url(${service.bgImage})` }}
              ></div>

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Content */}
              <div className="relative z-10 transition-colors duration-500 group-hover:text-white">
                {/* Number */}
                <span className="text-orange-500 text-2xl font-bold">
                  {service.id}
                </span>

                {/* Title */}
                <h3 className="text-2xl font-bold mt-4">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-4 leading-relaxed text-sm text-gray-600 group-hover:text-gray-200">
                  {service.desc}
                </p>

                {/* Arrow */}
                <div className="mt-6 text-orange-500 text-xl transform transition-transform duration-300 group-hover:translate-x-2">
                  <FaArrowRight />
                </div>
              </div>

              {/* Floating Icon with Flip */}
              <div className="absolute -bottom-6 right-6 w-14 h-14 bg-white shadow-md rounded-full flex items-center justify-center text-orange-500 text-xl
                              transform transition-transform duration-700 group-hover:rotate-y-180">
                <div className="transition-transform duration-700 group-hover:rotate-[360deg]">
                  {service.icon}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Custom rotate-y utility */}
      <style>
        {`
          .rotate-y-180 {
            transform: rotateY(180deg);
          }
        `}
      </style>
    </section>
  );
};

export default OurServices;
