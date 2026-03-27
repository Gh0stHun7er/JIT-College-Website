import React from "react";
import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white relative">
      <img
        src="https://jitechno.com/assets/images/slider/slide1.jpg"
        alt="motivational academic environment students success graduation"
        className="absolute w-full h-96 object-cover"
      />
      <div className="absolute w-full h-full bg-black opacity-55"></div>
      <div className="max-w-4xl mx-auto px-5 text-center relative z-10">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-6" data-aos="fade-up">
          Join JIT Borawan Today
        </h2>

        {/* Description */}
        <p className="text-lg md:text-xl mb-8 opacity-90" data-aos="fade-up" data-aos-delay="200">
          Begin your engineering career with expert faculty, modern infrastructure and strong placement support.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row justify-center gap-6" data-aos="fade-up" data-aos-delay="400">
          <Link
            to="/contact"
            className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-white hover:text-blue-600 transition">
            Apply Now
          </Link>

          <Link
            to="/contact"
            className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-white hover:text-blue-600 transition"
          >
            Get in Touch
          </Link>
        </div>

        {/* Additional Info */}
        <p className="mt-8 text-sm opacity-75">
          📞 Call us at: +91-12345-67890 | 📧 Email: admissions@jitechno.com
        </p>
      </div>
    </section>
  );
}

export default CTA;
