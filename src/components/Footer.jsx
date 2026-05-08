import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <div className="mb-4">
          <h2 className="text-xl font-bold">My Portfolio</h2>
          <p className="text-gray-400 text-sm mt-2">
            Built with React & Tailwind CSS.
          </p>
        </div>
        
        {/* Garis pemisah tipis */}
        <div className="w-full h-px bg-gray-800 my-6"></div>
        
        <p className="text-gray-500 text-xs">
          &copy; {new Date().getFullYear()} - All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;