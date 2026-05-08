import React from 'react';

const About = () => {
  const skills = ["React", "Tailwind CSS", "JavaScript", "Python", "PHP", "MySQL"];

  return (
    <section id="about" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Sisi Kiri: Deskripsi */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">About Me</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              I am a student passionate about web development and artificial intelligence. 
              I love building functional applications and constantly learning new technologies 
              to solve real-world problems.
            </p>
            <p className="text-gray-600 leading-relaxed">
              My journey started with building simple web tools, and now I'm focusing on 
              creating modern user interfaces with React and efficient backend systems.
            </p>
          </div>

          {/* Sisi Kanan: Skills */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Skills & Tech Stack</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <span 
                  key={index} 
                  className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg font-medium text-sm border border-blue-100"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;