import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // Import routing
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Services from "./pages/Services/Services";
import WhyChooseUs from "./pages/Whychooseus/WhyChooseUs";
import Process from "./pages/Ourprocess/Process";
import Contact from "./pages/Contact/Contact";

function App() {
  return (
    <div className="font-sans text-gray-800">
      <Router>
        <Navbar /> 
        <Routes>  
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Services />}/>
          <Route path="/whychoose" element={<WhyChooseUs />}/>
          <Route path="/process" element={<Process />}/>
          <Route path="/contact" element={<Contact />}/>
          {/* Add more routes here if you have more pages */}
        </Routes>
        <Footer /> 
      </Router>
    </div>
  );
}

export default App;
