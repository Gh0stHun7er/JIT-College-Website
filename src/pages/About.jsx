import React from "react";

function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-blue-600 text-white py-16" data-aos="fade-down">
        <div className="max-w-7xl mx-auto px-5 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About JIT Borawan</h1>
          <p className="text-lg opacity-90">
            Established in 1997, under Jawaharlal Nehru Charitable Educational Trust.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-5 py-16">
        {/* College Overview */}
        <section className="mb-16" data-aos="fade-up">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Our College</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                Jawaharlal Institute of Technology (JIT), Borawan is located in Borawan, Khargone, Madhya Pradesh. Governed by Jawaharlal Nehru Charitable Educational Trust (1996), the institute is AICTE approved and affiliated with RGPV Bhopal.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                JIT fosters engineering, research, innovation, and entrepreneurship through hands-on labs, modern classrooms, and real-world training.
              </p>
            </div>
            <div>
              <img
                src="https://i.ytimg.com/vi/2Ov6Nht0Bw0/maxresdefault.jpg"
                alt="engineering college building India students"
                className="w-full h-64 object-cover rounded-lg shadow-md"
              />
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Mission */}
          <div
            className="bg-white rounded-lg shadow-md p-8"
            data-aos="fade-right"
          >
            <h3 className="text-2xl font-bold text-blue-600 mb-4">
              🎯 Our Mission
            </h3>
            <p className="text-gray-700 leading-relaxed">
              To empower students with contemporary knowledge, critical thinking
              skills, and moral values to become agents of positive change in
              society. We are committed to academic excellence, research,
              innovation, and fostering a diverse, inclusive learning
              environment.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white rounded-lg shadow-md p-8" data-aos="fade-left">
            <h3 className="text-2xl font-bold text-blue-600 mb-4">
              👁️ Our Vision
            </h3>
            <p className="text-gray-700 leading-relaxed">
              To be a leading global university recognized for academic
              excellence, groundbreaking research, and producing graduates who
              make meaningful contributions to society. We envision a world where
              education is accessible and transformative for all.
            </p>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="mb-16" data-aos="fade-up">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            By The Numbers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: "3000+", label: "Students" },
              { number: "150+", label: "Faculty" },
              { number: "14+", label: "Departments" },
              { number: "19+", label: "Courses" },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="bg-blue-600 text-white rounded-lg p-8 text-center hover:shadow-lg transition"
                data-aos="zoom-in"
                data-aos-delay={idx * 100}
              >
                <p className="text-4xl font-bold mb-2">{stat.number}</p>
                <p className="text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Values */}
        <section className="mb-16" data-aos="fade-up">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "📚",
                title: "Excellence",
                desc: "Striving for the highest standards in everything we do",
              },
              {
                icon: "🤝",
                title: "Integrity",
                desc: "Upholding ethical principles and being honest in all dealings",
              },
              {
                icon: "🌍",
                title: "Inclusivity",
                desc: "Creating a welcoming and diverse community for all",
              },
              {
                icon: "💡",
                title: "Innovation",
                desc: "Fostering creativity and encouraging new ideas",
              },
              {
                icon: "🎯",
                title: "Accountability",
                desc: "Taking responsibility for our actions and outcomes",
              },
              {
                icon: "🏆",
                title: "Excellence",
                desc: "Committed to continuous improvement and growth",
              },
            ].map((value, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition"
                data-aos="fade-up"
                data-aos-delay={idx * 100}
              >
                <p className="text-4xl mb-4">{value.icon}</p>
                <h4 className="text-xl font-bold text-gray-800 mb-2">
                  {value.title}
                </h4>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Accreditation */}
        <section className="bg-white rounded-lg shadow-md p-12 text-center" data-aos="fade-up">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Accreditation & Recognition
          </h2>
          <p className="text-gray-700 text-lg mb-6">
            EduSite is accredited by the National Council for Educational
            Excellence and recognized globally for academic standards and
            research contributions.
          </p>
          <div className="flex justify-center gap-8 flex-wrap">
            <div className="text-center">
              <p className="text-4xl mb-2">🏅</p>
              <p className="font-semibold">ISO Certified</p>
            </div>
            <div className="text-center">
              <p className="text-4xl mb-2">⭐</p>
              <p className="font-semibold">Ranked in Top 50 Universities</p>
            </div>
            <div className="text-center">
              <p className="text-4xl mb-2">🌐</p>
              <p className="font-semibold">Global Recognition</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;