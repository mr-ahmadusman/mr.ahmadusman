
import React from 'react';
import { GraduationCap, Calendar, Award } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-gradient-to-br from-gray-50 via-slate-50 to-blue-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Education
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500 hidden md:block"></div>
            
            <div className="space-y-8">
              {/* Current Education */}
              <div className="relative flex items-start space-x-6">
                <div className="flex-shrink-0 relative">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                    <GraduationCap className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                </div>
                
                <div className="flex-1 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200/50 dark:border-gray-700/50">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2 md:mb-0">
                      Bachelor of Science in Computer Science
                    </h3>
                    <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-medium">2024 - Present</span>
                    </div>
                  </div>
                  
                  <h4 className="text-lg text-blue-600 dark:text-blue-400 font-semibold mb-3 flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    Riphah International University
                  </h4>
                  
                  <p className="text-justify text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                    Currently pursuing my degree with a focus on software development, web technologies, 
                    and computer science fundamentals. Actively participating in coding competitions, 
                    tech events, and building real-world projects to enhance practical skills.
                  </p>
                  
                  <div className="flex flex-wrap gap-3">
                    <span className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/50 dark:to-purple-900/50 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium">
                      In Progress
                    </span>
                    <span className="px-3 py-1 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/50 dark:to-emerald-900/50 text-green-700 dark:text-green-300 rounded-full text-sm font-medium">
                      Expected 2028
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Academic Stats */}
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200/50 dark:border-gray-700/50 hover:transform hover:scale-105">
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">3.1+</div>
              <div className="text-gray-600 dark:text-gray-300 font-medium">Current GPA</div>
            </div>
            <div className="text-center p-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200/50 dark:border-gray-700/50 hover:transform hover:scale-105">
              <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">15+</div>
              <div className="text-gray-600 dark:text-gray-300 font-medium">Projects Completed</div>
            </div>
            <div className="text-center p-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200/50 dark:border-gray-700/50 hover:transform hover:scale-105">
              <div className="text-4xl font-bold bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent mb-2">5+</div>
              <div className="text-gray-600 dark:text-gray-300 font-medium">Tech Skills</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
