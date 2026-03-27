import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-5">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* About */}
          <div>
            <h4 className="text-2xl font-bold mb-2 text-yellow-400">
              JIT Borawan
            </h4>
            <p className="text-gray-400 text-sm mb-3">
              Jawaharlal Institute of Technology (JIT), Borawan
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              AICTE approved, RGPV affiliated institute focused on innovation,
              practical learning, and industry-ready engineering education.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/" className="hover:text-yellow-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-yellow-400 transition">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-yellow-400 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Academics */}
          <div>
            
            <h4 className="text-lg font-semibold mb-4">Academics</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-yellow-400 cursor-pointer transition">
                <a href="#courses" className="hover:text-yellow-400 transition">
                  Courses
                </a>
              </li>
    
              <Link
                  to="/contact"
                  className="hover:text-yellow-400 cursor-pointer transition">
                  Admissions
              </Link>

              {/* <li className="hover:text-yellow-400 cursor-pointer transition">
                <a href="#facilities" className="hover:text-yellow-400 transition">
                   Facilities
                </a>
              </li> */}

            </ul>
          </div>

          {/* Contact */}


          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <p className="text-gray-400 text-sm mb-2">
              📍 Borawan, Kasrawad, Khargone (M.P.)
            </p>
            <p className="text-gray-400 text-sm mb-2">
              📞 +91-12345-67890
            </p>
            <p className="text-gray-400 text-sm">
              📧 admissions@jitechno.com
            </p>
            
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-6"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-400 text-sm">
            © 2024 JIT Borawan. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="https://www.facebook.com/JITBorawan" className="bg-gray-800 p-2 rounded-full hover:bg-yellow-400 hover:text-black transition">
              <FaFacebookF />
            </a>
            <a href="https://twitter.com/JITBorawan" className="bg-gray-800 p-2 rounded-full hover:bg-yellow-400 hover:text-black transition">
              <FaTwitter />
            </a>
            <a href="https://www.linkedin.com/school/jit-borawan/" className="bg-gray-800 p-2 rounded-full hover:bg-yellow-400 hover:text-black transition">
              <FaLinkedinIn />
            </a>
            <a href="https://www.instagram.com/jitborawan" className="bg-gray-800 p-2 rounded-full hover:bg-yellow-400 hover:text-black transition">
              <FaInstagram />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;