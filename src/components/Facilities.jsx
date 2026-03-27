import React from "react";
import { FaBook, FaDumbbell, FaUtensils, FaChalkboardTeacher, FaFutbol, FaHospital } from "react-icons/fa";

// Facilities data array
const facilitiesData = [
  {
    id: 1,
    title: "Smart Classroom",
    description: "Digital classrooms with projectors and interactive learning technology",
    imageUrl: "https://img.freepik.com/premium-photo/wide-angle-view-high-school-students-sitting-desks-classroom-using-laptops_875825-27040.jpg",
  },
  {
    id: 2,
    title: "Labs",
    description: "Computer and electronics labs for hands-on engineering experience",
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 3,
    title: "Library",
    description: "Students studying in a well-equipped library with vast resources",
    imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 6,
    title: "Auditorium",
    description: "Seminar hall for events and presentations",
    imageUrl: "https://img.freepik.com/premium-photo/female-student-takes-notes-during-lecture-spacious-university-auditorium-filled-with-engaged-attendees_1275033-4517.jpg",
  label: "Auditorium",
  },
  {
    id: 5,
    title: "Sports",
    description: "Playground and cricket ground for sports activities",
    imageUrl: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=400&q=80",
  },
    {
    id: 6,
    title: "Hostel",
    description: "Comfortable student hostel building with modern amenities",
    imageUrl: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=400&q=80",
  },
];

function Facilities() {
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-5">
        {/* Section Heading */}
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Our Facilities
          </h2>
          <p className="text-gray-600 text-lg">
            Everything you need for a comfortable campus life
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilitiesData.map((facility) => (
            <div
              key={facility.id}
              className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-lg hover:bg-blue-50 transition duration-300"
              data-aos="fade-up"
            >
              {/* Image */}
              <img
                src={facility.imageUrl}
                alt={facility.title}
                className="w-full h-32 object-cover rounded-lg mb-4"
                loading="lazy"
              />

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {facility.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600">{facility.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Facilities;
