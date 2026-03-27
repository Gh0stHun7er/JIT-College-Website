import React from "react";

// Campus images array
const campusImages = [
  {
    id: 1,
    url: "https://www.timeshighereducation.com/sites/default/files/Pictures/web/n/j/q/student-teachers-being-taught-in-classroom.jpg",
    label: "Classrooms",
  },
  {
 
    id: 2,
    url: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1600&q=80",
    label: "Library Study Area",
  },
  {
    id: 3,
    url: "https://dgu.ac/thumb/1400x560/images/header-images/life-at-dgu/college-fest/4.jpg",
    label: "Campus Events", 
  },

    {
    id: 5,
    url: "https://c.stocksy.com/a/WEM300/z9/800452.jpg",
    label: "Students Walking on Campus",
  },
  {
    id: 5,
    url: "https://saketcollege.edu.in/static/images/visit/CampusGardenImage.jpg",
    label: "Campus Garden",
  },
  {
    id: 6,
    url: "https://www.eventbrite.com/blog/wp-content/uploads/2022/09/jannes-glas-0NaQQsLWLkA-unsplash.jpg",
    label: "Sports Facilities", 
  },
];

function Campus() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-5">
        {/* Section Heading */}
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Our Campus
          </h2>
          <p className="text-gray-600 text-lg">
            Explore our world-class facilities and beautiful campus
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campusImages.map((image) => (
            <div
              key={image.id}
              className="relative overflow-hidden rounded-xl shadow-soft hover:shadow-elevated transition duration-500 group cursor-pointer transform hover:-translate-y-2"
              data-aos="flip-left"
            >
              {/* Image */}
              <img
                src={image.url}
                alt={image.label}
                loading="lazy"
                className="w-full h-64 object-cover group-hover:scale-125 transition duration-500 filter group-hover:brightness-75"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end justify-center pb-6">
                <p className="text-white font-bold text-lg">{image.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Campus;
