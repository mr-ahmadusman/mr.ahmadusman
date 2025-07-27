
import React from 'react';
import { Code, Database, Globe, Smartphone } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Frontend Development',
      description: 'HTML, CSS, JavaScript, React',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: 'Backend Development', 
      description: 'PHP, Laravel, Node.js, MySQL',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: 'Full Stack',
      description: 'End-to-end web solutions',
      color: 'from-green-500 to-teal-500'
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: 'Responsive Design',
      description: 'Mobile-first approach',
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-purple-50/50 dark:from-gray-800/50 dark:via-transparent dark:to-gray-700/50"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <div className="space-y-8">
            <div className="prose prose-lg max-w-none">
              <p className="text-justify md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                I'm a motivated <span className="font-semibold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">Web Developer</span> with strong technical and communication skills. 
                My goal is to become a professional full-stack developer and contribute to the tech industry.
              </p>
              <p className="text-justify md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                Currently exploring advanced concepts in web development, I'm passionate about creating 
                innovative solutions that make a difference. I enjoy working with modern technologies 
                and am always eager to learn new skills.
              </p>
              <p className="text-justify md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
                I believe in writing clean, maintainable code and creating user experiences that are both 
                beautiful and functional. Let's build something amazing together!
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:transform hover:scale-105 border border-gray-200/50 dark:border-gray-700/50 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <h4 className="font-bold text-gray-800 dark:text-white mb-2 text-sm sm:text-base">
                    {feature.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-10 animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full opacity-10 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          {[
            { number: '20+', label: 'Projects Completed' },
            { number: '6+', label: 'Technologies' },
            { number: '100%', label: 'Client Satisfaction' },
            { number: '2+', label: 'Years Learning' }
          ].map((stat, index) => (
            <div key={stat.label} className="text-center group">
              <div className="text-3xl md:text-4xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.number}
              </div>
              <div className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
