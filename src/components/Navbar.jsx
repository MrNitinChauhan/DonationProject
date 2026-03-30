import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="mx-auto px-6 py-4">
        <div className="glass-card px-8 py-3 flex items-center justify-between rounded-full">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center text-white font-bold">
              ❤
            </div>
            <span className="font-heading text-xl font-bold tracking-tight text-brown-900">SAVE LIVES</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-medium hover:text-orange-600 transition-colors">Our Mission</a>
            <a href="#impact" className="text-sm font-medium hover:text-orange-600 transition-colors">Impact</a>
            {/* <a href="#gallery" className="text-sm font-medium hover:text-orange-600 transition-colors">Gallery</a> */}
            <a href="#donate" className="btn-primary py-2 px-6 text-sm">Donate Now</a>
          </div>
          
          <button className="md:hidden text-brown-900">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
