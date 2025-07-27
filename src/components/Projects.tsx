
import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Extbuy E-Commerce Website',
      description: 'A full-stack e-commerce platform built with Bootstrap and Laravel, featuring user authentication, shopping cart, and payment integration.',
      image: '/lovable-uploads/Screenshot 2025-07-16 203308.png',
      techStack: ['Bootstrap', 'Laravel', 'MySQL', 'Tailwind CSS'],
      demoLink: 'https://extbuy.om/',
      githubLink: '/'
    },
    {
      title: 'Juanmy Records Bloging Website',
      description: 'A simple and powerful task management tool with real-time updates and drag-and-drop boards to organize your work and boost productivity.',
      image: '/lovable-uploads/Screenshot 2025-07-16 203826.png',
      techStack: ['Bootstrap', 'React.js', 'PHP', 'Laravel'],
      demoLink: 'https://juanmyrecords.com/',
      githubLink: '/'
    },
    {
      title: 'FXGlide – Smooth  Smart Forex Trading!',
      description: 'FxGlide is a forex and CFD trading platform offering access to global markets, including crypto, commodities, and indices.',
      image: '/lovable-uploads/fxglaide.png',
      techStack: [ 'Bootstrap', 'CSS' , 'JavaScript', 'API Integration','PHP','Laravel'],
      demoLink: 'https://www.fxglide.com/',
      githubLink: '/'
    },
    {
      title: 'Wadi Al Dhaid Explorer — Oasis & Heritage Guide',
      description: 'Discover the beauty of Wadi Al Dhaid — an oasis of nature, heritage, and desert charm in the heart of Sharjah.',
      image: '/lovable-uploads/Screenshot 2025-07-27 112443.png',
      techStack: ['Bootstrap', 'React.js', 'PHP', 'Laravel'],
      demoLink: 'https://wadi-al-dhaid.vercel.app/',
      githubLink: '/'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-justify text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 text-blue-700 dark:text-blue-300 text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <a
                    href={project.demoLink} target='_blank'
                    className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors text-sm font-medium"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                  <a
                    href={project.githubLink}
                    className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors text-sm font-medium"
                  >
                    <Github className="w-4 h-4" />
                    Source Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
