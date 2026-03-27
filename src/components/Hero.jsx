
import * as React from 'react';
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="relative h-[100vh] flex items-center justify-center text-center text-white">
      
      {/* Background Image */}
      <img
        src="https://jitechno.com/assets/images/slider/slide1.jpg"
        alt="JIT Borawan Campus Entrance"
        className="absolute w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute w-full h-full bg-black opacity-60"></div>

      {/* Content */}
      <div className="relative z-10 px-4 max-w-3xl">
        
        <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
          Empowering Future Engineers
        </h1>

        <h2 className="text-2xl md:text-3xl font-semibold text-yellow-400 mb-4">
          Jawaharlal Institute of Technology, Borawan
        </h2>

        <p className="text-lg md:text-xl mb-6 text-gray-200">
          Established in 1997, JIT Borawan is an AICTE-approved institute affiliated with RGPV Bhopal, 
          dedicated to excellence in engineering education, innovation, and career-focused learning.
        </p>

        {/* <button className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-300 transition duration-300 transform hover:scale-105 shadow-lg">
          Apply Now
        </button> */}
        
        <Link
            to="/contact"
            className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-white hover:text-blue-600 transition">
            Apply Now
        </Link>

      </div>
    </div>
  );
}

export default Hero;