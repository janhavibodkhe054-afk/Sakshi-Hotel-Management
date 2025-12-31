import React from "react";

// Images
import Img1 from "../../../assets/images/wedo1.jpg";
import Img2 from "../../../assets/images/wedo2.jpg";
import Img3 from "../../../assets/images/wedo3.jpg";
import Img4 from "../../../assets/images/wedo4.jpg";
import Img5 from "../../../assets/images/service1.jpg";

const steps = [
  {
    step: "01",
    title: "Consultation",
    desc: "We begin by understanding your vision, goals, target audience, and budget to create a clear, customized roadmap for your hospitality business.",
    image: Img1,
  },
  {
    step: "02",
    title: "Planning & Design",
    desc: "Detailed architectural planning, interior layouts, kitchen workflow design, and operational structuring ensure efficiency and profitability.",
    image: Img2,
  },
  {
    step: "03",
    title: "Implementation",
    desc: "Complete execution of hotel, restaurant, or café setup with strict quality control, timeline management, and budget supervision.",
    image: Img3,
  },
  {
    step: "04",
    title: "Training & Support",
    desc: "Staff training, SOP development, menu guidance, and operational support to maintain service standards and smooth daily operations.",
    image: Img4,
  },
  {
    step: "05",
    title: "Launch & Growth",
    desc: "Brand positioning, marketing strategies, launch support, and growth planning to ensure long-term success and profitability.",
    image: Img5,
  },
];

const ProcessCards = () => {
  return (
    <section className="bg-white py-32">
      <div className="container mx-auto px-6 md:px-16 text-center">
        {/* Heading */}
        <div className="max-w-4xl mx-auto mb-24">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Our <span className="text-orange-500">Process</span>
          </h2>
          <p className="mt-6 text-gray-600 text-lg leading-relaxed">
            At Sakshi Hotel Management, we follow a structured, result-driven
            process to ensure your hospitality business succeeds from concept to
            launch and beyond.
          </p>
        </div>

        {/* Process Flow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {steps.map((item, index) => (
            <div
              key={index}
              className="group relative h-[420px] overflow-hidden rounded-3xl shadow-xl mx-auto w-full"
            >
              {/* Background Image */}
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/45"></div>

              {/* Step Number */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 text-white text-4xl font-bold opacity-90">
                {item.step}
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 w-full p-6 translate-y-20 group-hover:translate-y-0 transition-all duration-500">
                <h3 className="text-xl font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm text-gray-200 leading-relaxed opacity-0 group-hover:opacity-100 transition duration-500">
                  {item.desc}
                </p>

                <div className="mt-4 mx-auto h-1 w-10 bg-orange-500 group-hover:w-24 transition-all duration-500"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Extra Hotel Management Info */}
        <div className="mt-32 max-w-5xl mx-auto">
  <h3 className="text-3xl font-bold text-gray-900">
    Complete <span className="text-orange-500">Hospitality Management Expertise</span>
  </h3>

  <p className="mt-6 text-gray-600 text-lg leading-relaxed">
    At Sakshi Hotel Management, our expertise goes far beyond design and setup.
    We provide complete hospitality management support that helps hotels,
    restaurants, cafés, resorts, and banquet operations run efficiently,
    profitably, and consistently. Our focus is on creating well-managed
    properties that deliver excellent guest experiences while maintaining
    strong operational control.
  </p>

  {/* Highlight Points */}
  <div className="mt-10 grid md:grid-cols-3 gap-8 text-left">
    <div className="p-6 bg-gray-50 rounded-xl">
      <h4 className="font-semibold text-gray-900">
        Hotel Operations & Management
      </h4>
      <p className="mt-2 text-sm text-gray-600">
        End-to-end operational planning including SOP development, staff
        structure, inventory control, cost management, and daily operational
        efficiency for smooth hotel and restaurant functioning.
      </p>
    </div>

    <div className="p-6 bg-gray-50 rounded-xl">
      <h4 className="font-semibold text-gray-900">
        Service Standards & Guest Experience
      </h4>
      <p className="mt-2 text-sm text-gray-600">
        We focus on service quality, staff training, menu engineering, and
        workflow optimization to ensure consistent service standards and
        memorable guest experiences across all touchpoints.
      </p>
    </div>

    <div className="p-6 bg-gray-50 rounded-xl">
      <h4 className="font-semibold text-gray-900">
        Revenue Growth & Business Sustainability
      </h4>
      <p className="mt-2 text-sm text-gray-600">
        Strategic pricing, marketing support, banquet planning, and revenue
        optimization strategies designed to improve profitability and ensure
        long-term growth of your hospitality business.
      </p>
    </div>
  </div>
</div>

        {/* Our Approach */}
        <div className="mt-32 max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-gray-900">
            Our <span className="text-orange-500">Approach</span>
          </h3>
          <p className="mt-6 text-gray-600 text-lg leading-relaxed">
            Every project is handled with professionalism, attention to detail,
            and a commitment to excellence. We focus on creating operationally
            efficient hospitality spaces that leave a lasting impression on
            your guests.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProcessCards;
