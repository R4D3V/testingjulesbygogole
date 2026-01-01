import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-slate-900 text-white shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold text-cyan-400">TechServe</a>
        <div className="hidden md:flex items-center space-x-6">
          <a href="#services" className="hover:text-cyan-400 transition-colors">Services</a>
          <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
          <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
        </div>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden px-6 pt-2 pb-4">
          <a href="#services" className="block py-2 text-center hover:bg-slate-800 rounded transition-colors">Services</a>
          <a href="#about" className="block py-2 text-center hover:bg-slate-800 rounded transition-colors">About</a>
          <a href="#contact" className="block py-2 text-center hover:bg-slate-800 rounded transition-colors">Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
