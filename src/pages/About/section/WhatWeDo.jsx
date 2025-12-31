import React from "react";
import HotelImage from "../../../assets/images/wedo1.jpg"; // replace with your actual image
import RestaurantImage from "../../../assets/images/wedo2.jpg"; // replace with your actual image
import BanquetImage from "../../../assets/images/wedo3.jpg"; // replace with your actual image
import MarketingImage from "../../../assets/images/wedo4.jpg"; // replace with your actual image

const WhatWeDo = () => {
  const services = [
    {
      title: "Hotel & Resort Setup",
      desc: "Complete planning, design, and execution tailored to your brand.",
      image: HotelImage,
    },
    {
      title: "Restaurant & Café Planning",
      desc: "Layout, kitchen setup, and menu creation for profitable operations.",
      image: RestaurantImage,
    },
    {
      title: "Banquet & Event Management",
      desc: "Custom menus and operational strategies for seamless events.",
      image: BanquetImage,
    },
    {
      title: "Marketing & Promotion",
      desc: "Innovative strategies to increase visibility and attract customers.",
      image: MarketingImage,
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 md:px-16 text-center">
        <p className="text-orange-500 text-sm mb-2">OUR SERVICES</p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          What We Do
        </h2>
        <p className="text-gray-600 mb-12">
          We provide a comprehensive range of services to help your hospitality business thrive.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition">
              <div className="w-36 h-36 mx-auto mb-4">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover rounded-full border-4 border-white shadow-md"
                />
              </div>
              <h4 className="text-orange-500 text-sm mb-1">Service</h4>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
