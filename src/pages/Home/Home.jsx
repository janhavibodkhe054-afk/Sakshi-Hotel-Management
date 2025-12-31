import Hero from "./section/Hero";
import ExpertiseCards from "./section/ExpertiseCards";
import AboutUs from "./section/AboutUs";
import ServicesHome from "./section/ServicesHome";
import OurProcess from "./section/OurProcess";
import Testimonial from "./section/Testimonial";

const Home = () => {
  return (
    <>
      <Hero />
      <ExpertiseCards/>
      <AboutUs/>
      <ServicesHome/>
      <OurProcess/>
      <Testimonial/>
    </>
  );
};

export default Home;
