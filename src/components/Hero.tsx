
import React, { useState, useEffect } from 'react';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import WhatsappIcon from './WhatsappIcon';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const fullText = 'Ahmad Usman';
  
  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 300); // Changed from 150ms to 400ms to slow down the animation

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <div className="mb-8 animate-fade-in">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent leading-tight min-h-[1.2em]">
                {displayText}
                <span className="animate-pulse">|</span>
              </h1>
              <h2 className="text-xl sm:text-2xl lg:text-3xl text-gray-700 dark:text-gray-300 mb-6 font-medium">
                Web Developer
              </h2>
              <p className="text-justify text-base sm:text-lg lg:text-xl text-gray-600 dark:text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8">
                Passionate about building beautiful and functional websites with modern technologies and clean code.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <a
                href="/lovable-uploads/Ahmad's CV.pdf"
                download
                className="flex items-center gap-2 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white px-8 py-4 rounded-full hover:shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-500 font-medium text-lg"
                style={{ textDecoration: 'none' }}
              >
                <Download className="w-5 h-5" />
                Download CV
              </a>
              <div className="flex gap-4">
                <a href="https://wa.me/923479996185" target="_blank" rel="noopener noreferrer" className="social-icon" title="WhatsApp">
                    <WhatsappIcon style={{ width: 24, height: 24 }} />
                  </a>
                  <a href="https://github.com/mr-ahmadusman" target="_blank" rel="noopener noreferrer" className="social-icon">
                    <Github className="w-6 h-6" />
                  </a>
                  <a href="https://www.linkedin.com/in/ahmad-usman-777b45368/" target="_blank" rel="noopener noreferrer" className="social-icon">
                    <Linkedin className="w-6 h-6" />
                  </a>
                  <a href="mailto:mr.ahmadusman2004@gmail.com" className="social-icon">
                    <Mail className="w-6 h-6" />
                  </a>
              </div>
            </div>
          </div>

          {/* Right Side - Professional Image */}
          <div className="order-1 lg:order-2 flex justify-center animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <div className="relative">
              <div className="w-80 h-80 sm:w-96 sm:h-96 lg:w-[450px] lg:h-[450px] rounded-3xl overflow-hidden shadow-2xl shadow-blue-500/20 transform hover:scale-105 transition-all duration-700">
                <img 
                  src="/lovable-uploads/ahmad.JPG" 
                  alt="Ahmad Usman - Web Developer" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 via-transparent to-transparent"></div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full opacity-15 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <div className="absolute top-1/2 -left-8 w-16 h-16 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full opacity-25 animate-bounce" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-16 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-500 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
