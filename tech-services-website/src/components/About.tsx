import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <img
              src="https://via.placeholder.com/600x400"
              alt="About Us"
              className="rounded-lg shadow-lg"
            />
          </div>
          <div className="md:w-1/2 md:pl-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">About Our Company</h2>
            <p className="text-slate-600 mb-4">
              We are a team of dedicated IT professionals with a passion for solving complex technical challenges. With years of experience in the industry, we pride ourselves on delivering high-quality, reliable, and efficient tech services to businesses of all sizes.
            </p>
            <p className="text-slate-600">
              Our mission is to provide our clients with the best possible IT solutions, enabling them to focus on what they do best: growing their business. We believe in building long-term relationships based on trust, transparency, and exceptional service.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
