import React, { useState, useEffect } from 'react';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  const skills = [
    { name: 'HTML/CSS', percentage: 90, color: 'from-orange-500 via-red-500 to-pink-500' },
    { name: 'JavaScript', percentage: 70, color: 'from-yellow-500 via-orange-500 to-red-500' },
    { name: 'ReactJS', percentage: 80, color: 'from-blue-500 via-cyan-500 to-teal-500' },
    { name: 'PHP/Laravel', percentage: 90, color: 'from-purple-500 via-pink-500 to-rose-500' },
    { name: 'MySQL', percentage: 70, color: 'from-green-500 via-emerald-500 to-teal-500' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
      observer.observe(skillsSection);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-gray-50 via-slate-50 to-blue-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 mx-auto rounded-full mb-4"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Proficient in modern web technologies with hands-on experience in building scalable applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="group bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:transform hover:scale-105 border border-gray-200/50 dark:border-gray-700/50"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                  {skill.name}
                </h3>
                <span className="text-lg font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
                  {skill.percentage}%
                </span>
              </div>
              
              <div className="relative">
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden shadow-inner">
                  <div
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-2000 ease-out transform ${
                      isVisible ? 'translate-x-0' : '-translate-x-full'
                    } group-hover:animate-pulse relative overflow-hidden`}
                    style={{
                      width: isVisible ? `${skill.percentage}%` : '0%',
                      transitionDelay: `${index * 200}ms`
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
                  </div>
                </div>
                
                {/* Skill level indicator */}
                <div 
                  className="absolute top-0 h-4 w-1 bg-white rounded-full shadow-lg transition-all duration-2000 ease-out"
                  style={{
                    left: isVisible ? `${skill.percentage}%` : '0%',
                    transitionDelay: `${index * 200 + 1000}ms`,
                    transform: 'translateX(-50%)'
                  }}
                ></div>
              </div>
              
              <div className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                {skill.percentage >= 85 ? 'Expert' : skill.percentage >= 75 ? 'Advanced' : skill.percentage >= 65 ? 'Intermediate' : 'Learning'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
