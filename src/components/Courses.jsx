import React, { useEffect, useState } from "react";
import { CgLaptop } from "react-icons/cg";
import { FaCogs, FaMicrochip, FaNetworkWired, FaCode, FaDatabase } from "react-icons/fa";

const fakeCoursesApi = () =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          title: "B.Tech - Mechanical",
          description: "CBM, CAD/CAM, and robotics for modern industry.",
          icon: <FaCogs className="text-gray-600" />,
          imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1600&q=80", 
      
        },
        {
          id: 2,
          title: "B.Tech - Civil",
          description: "Structural engineering, construction, and urban planning.",
          icon: <FaNetworkWired className="text-green-600" />,
          imageUrl: "https://jitechno.com/assets/images/blog/latest-blog/Civil%20Engineering.jpg",
        },
        {
          id: 3,
          title: "B.Tech - Electrical",
          description: "Power systems, smart grids, and renewable power.",
          icon: <FaCode className="text-yellow-600" />,
          imageUrl: "https://i.pinimg.com/474x/f5/93/b1/f593b1e3f24b408e35299c1af23b2c74.jpg",
        },
        {
          id: 4,
          title: "B.Tech - CSE",
          description: "Focus on AI, ML, Cloud and software development.",
          icon: <FaMicrochip className="text-blue-600" />,
          imageUrl: "https://jitechno.com/assets/images/blog/latest-blog/Computer%20Science%20.jpg",
        },
        {
          id: 5,
          title: "B.Tech - IT",
          description: "Information systems, cybersecurity, and data analytics.",
          icon: <CgLaptop className="text-indigo-600" />,
          imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=400&q=80",
        },
        {
          id: 6,
          title: "M.Tech / MCA",
          description: "Advanced research and professional software engineering.",
          icon: <FaDatabase className="text-purple-600" />,
          imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80",
        },
      ]);
    }, 600);
  });

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fakeCoursesApi().then((data) => {
      if (active) {
        setCourses(data);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="py-16 bg-gray-100" id="courses">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Courses</h2>
          <p className="text-gray-600 text-lg">15+ programs, engineering, research and professional learning.</p>
        </div>

        {loading ? (
          <div className="text-center">
            <p className="text-gray-700 font-semibold">Loading courses...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-xl shadow-soft p-6 hover:shadow-elevated transition duration-300 hover:scale-105 card-hover"
                data-aos="zoom-in"
              >
                <img
                  src={course.imageUrl}
                  alt={course.title}
                  className="w-full h-32 object-cover rounded-lg mb-4"
                  loading="lazy"
                />
                <div className="text-5xl mb-4">{course.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{course.title}</h3>
                <p className="text-gray-600 mb-5">{course.description}</p>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-transform transform hover:scale-105">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Courses;
