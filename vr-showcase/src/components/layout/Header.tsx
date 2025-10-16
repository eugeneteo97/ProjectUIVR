import React from 'react';
import { Button } from '../ui/Button';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-lg border-b border-gray-200">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <div className="flex items-center space-x-2">
            <div className="text-2xl">🥽</div>
            <h1 className="text-xl font-bold text-gradient">
              VR Showcase
            </h1>
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a 
              href="#gallery" 
              className="text-gray-600 hover:text-temu-orange-500 transition-colors duration-200"
            >
              Gallery
            </a>
            <a 
              href="#about" 
              className="text-gray-600 hover:text-temu-orange-500 transition-colors duration-200"
            >
              About
            </a>
            <a 
              href="#contact" 
              className="text-gray-600 hover:text-temu-orange-500 transition-colors duration-200"
            >
              Contact
            </a>
          </nav>
          
          {/* CTA Button */}
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm" className="hidden md:inline-flex">
              Download Portfolio
            </Button>
            <Button size="sm">
              Get in Touch
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;