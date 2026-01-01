import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="bg-slate-900 text-white py-20">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
          Expert Tech Solutions for Your Business
        </h1>
        <p className="text-lg md:text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
          From network installations to software troubleshooting, we provide reliable and efficient tech services to keep your business running smoothly.
        </p>
        <a
          href="#contact"
          className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-8 rounded-full transition-colors"
        >
          Get a Free Quote
        </a>
      </div>
    </section>
  );
};

export default Hero;
