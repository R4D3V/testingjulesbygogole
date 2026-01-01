import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white py-8">
      <div className="container mx-auto px-6 text-center">
        <p className="mb-4">&copy; 2024 TechServe. All rights reserved.</p>
        <div className="flex justify-center space-x-4">
          <a href="#" className="hover:text-cyan-400 transition-colors">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.46 6c-.8.35-1.65.58-2.5.68a4.38 4.38 0 001.92-2.4c-.87.52-1.83.9-2.85 1.1A4.37 4.37 0 0015.35 4c-2.4 0-4.35 1.95-4.35 4.35 0 .34.04.67.1.98C7.5 9.12 4.02 7.15 1.63 4.15c-.38.65-.6 1.4-.6 2.2 0 1.5.76 2.82 1.92 3.6a4.34 4.34 0 01-2-.55v.05c0 2.1 1.5 3.85 3.5 4.25-.36.1-.75.15-1.15.15-.28 0-.55-.03-.82-.08a4.36 4.36 0 004.07 3.03 8.76 8.76 0 01-5.42 1.87c-.35 0-.7-.02-1.04-.06a12.34 12.34 0 006.67 1.95c8 0 12.38-6.63 12.38-12.38 0-.19 0-.38-.01-.56.85-.62 1.58-1.4 2.16-2.24z"></path>
            </svg>
          </a>
          <a href="#" className="hover:text-cyan-400 transition-colors">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"></path>
            </svg>
          </a>
          <a href="#" className="hover:text-cyan-400 transition-colors">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V9h2v7zm4 0h-2V9h2v7z"></path>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
