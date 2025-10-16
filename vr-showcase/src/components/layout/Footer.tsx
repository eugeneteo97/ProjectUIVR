import React from 'react';
import { Button } from '../ui/Button';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand & Bio */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="text-2xl">🥽</div>
              <h3 className="text-xl font-bold">VR Showcase</h3>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Passionate VR designer creating immersive experiences across gaming, 
              architecture, and education. Specializing in cutting-edge virtual reality 
              solutions that push the boundaries of digital interaction.
            </p>
          </div>
          
          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <div className="flex flex-col space-y-2">
              <a 
                href="#gallery" 
                className="text-gray-300 hover:text-temu-orange-400 transition-colors duration-200 text-sm"
              >
                VR Gallery
              </a>
              <a 
                href="#about" 
                className="text-gray-300 hover:text-temu-orange-400 transition-colors duration-200 text-sm"
              >
                About Me
              </a>
              <a 
                href="#contact" 
                className="text-gray-300 hover:text-temu-orange-400 transition-colors duration-200 text-sm"
              >
                Contact
              </a>
            </div>
          </div>
          
          {/* Contact & Social */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Get in Touch</h4>
            <div className="space-y-3">
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full justify-start bg-transparent border-temu-orange-400 text-temu-orange-400 hover:bg-temu-orange-400 hover:text-white"
                leftIcon={
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                }
              >
                email@example.com
              </Button>
              
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full justify-start bg-transparent border-temu-blue-400 text-temu-blue-400 hover:bg-temu-blue-400 hover:text-white"
                leftIcon={
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clipRule="evenodd" />
                  </svg>
                }
              >
                LinkedIn Profile
              </Button>
              
              <Button 
                variant="accent" 
                size="sm" 
                className="w-full"
                leftIcon={
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1v-2zM3 7a1 1 0 011-1h12a1 1 0 011 1v8a1 1 0 01-1 1H4a1 1 0 01-1-1V7zM5 5a1 1 0 000 2h10a1 1 0 100-2H5z" clipRule="evenodd" />
                  </svg>
                }
              >
                Download Portfolio
              </Button>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 VR Showcase. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <span className="text-gray-400 text-sm">Built with Next.js & ❤️</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;