import { useState } from "react";
import { Link } from "react-router-dom";
import { FaMoon, FaSun } from "react-icons/fa";

function Navbar({ darkMode, toggleDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white/10 backdrop-blur-xl text-white fixed w-full top-0 z-50 border-b border-white/20">
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold animate-fade-in cursor-pointer text-white/80 hover:text-white transition">JIT Borawan</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6 ml-auto">
          <ul className="flex space-x-6 font-semibold text-white/80">
            <li>
              <Link to="/" className="transition duration-300 text-white/80 hover:text-white group">
                Home
                <span className="block h-1 mt-1 max-w-0 bg-white transition-all duration-300 group-hover:max-w-full"></span>
              </Link>
            </li>
            <li>
              <Link to="/about" className="transition duration-300 text-white/80 hover:text-white group">
                About
                <span className="block h-1 mt-1 max-w-0 bg-white transition-all duration-300 group-hover:max-w-full"></span>
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition duration-300 text-white/80 hover:text-white group">
                Contact
                <span className="block h-1 mt-1 max-w-0 bg-white transition-all duration-300 group-hover:max-w-full"></span>
              </Link>
            </li>
          </ul>
          <button
            className="text-lg text-white hover:text-accent transition"
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>

        {/* Mobile button */}
        <button
          className="md:hidden ml-auto text-2xl hover:scale-110 transition"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Open mobile menu"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="md:hidden bg-blue-700 text-center py-4 space-y-4 animate-slide-down">
          <li>
            <Link to="/" onClick={() => setMenuOpen(false)} className="block hover:text-accent transition">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" onClick={() => setMenuOpen(false)} className="block hover:text-accent transition">
              About
            </Link>
          </li>
          <li>
            <Link to="/contact" onClick={() => setMenuOpen(false)} className="block hover:text-accent transition">
              Contact
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;