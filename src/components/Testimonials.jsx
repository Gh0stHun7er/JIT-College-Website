import React from "react";
import { FaRegSmile } from "react-icons/fa";

// Testimonials data array
const testimonialsData = [
  {
    id: 1,
    name: "Akhilesh Sharma",
    course: "B.Tech CSE",
    text: "JIT Borawan faculty gave me real guidance for Python and Power BI projects. I feel industry-ready after hands-on labs.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: 2,
    name: "Pooja Verma",
    course: "MCA",
    text: "The training and startup mentorship helped me build a live application during final semester. Support is unmatched.",
    imageUrl: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    id: 3,
    name: "Raghav Gupta",
    course: "B.Tech Mechanical",
    text: "Environment is excellent for engineering research and innovation. Clubs, labs, and project culture are strong.",
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: 4,
    name: "Neha Jain",
    course: "B.Tech Civil",
    text: "This institute gave me a strong foundation in academics and practical skills, plus placement guidance that works.",
    imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
  },
];

function Testimonials() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-5">
        {/* Section Heading */}
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Student Testimonials
          </h2>
          <p className="text-gray-600 text-lg">
            What our students have to say about their experience
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonialsData.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-blue-50 rounded-lg shadow-md p-8 border-l-4 border-blue-600 hover:shadow-lg transition duration-300"
              data-aos="fade-left"
            >
              {/* Star Rating */}
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">
                    ⭐
                  </span>
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>

              {/* Student Info */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.imageUrl}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <h4 className="font-bold text-gray-800">
                    {testimonial.name}
                  </h4>
                  <p className="text-gray-600 text-sm">{testimonial.course}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
