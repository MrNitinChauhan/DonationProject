import React from 'react';
import heroImg from '../assets/hero.png';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImg} 
          alt="Save Lives" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-brown-900/90 via-brown-900/60 to-transparent"></div>
      </div>

      <div className="container relative z-10 mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up">
          <span className="inline-block bg-orange-600/20 text-orange-400 text-xs font-bold tracking-widest uppercase px-4 py-1 rounded-full mb-6 border border-orange-600/30">
            Together, we can save lives
          </span>
          <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Save Lives. <br />
            <span className="text-orange-400 italic">End Hunger.</span>
          </h1>
          <p className="text-lg text-cream/80 mb-10 max-width-xl leading-relaxed">
            Join us in the fight against Kwashiorkor and malnutrition. 
            Every child deserves a healthy life and a chance to thrive. 
            Your kindness is their hope.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#donate" className="btn-primary">Donate Now</a>
            <a href="#about" className="btn-outline border-white text-white hover:bg-white hover:text-brown-900">
              Learn More
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M14.707 12.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>

        <div className="hidden md:block relative animate-float">
          <div className="glass-card p-8 rounded-3xl relative z-10 max-w-sm ml-auto">
            <div className="text-orange-600 text-5xl font-bold mb-2 font-heading">1 in 6</div>
            <p className="text-brown-900 font-semibold mb-4">
              children suffer from malnutrition
            </p>
            <div className="text-sm text-brown-500 italic">
              — WHO Global Report
            </div>
          </div>
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-orange-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-brown-500/10 rounded-full blur-3xl"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
