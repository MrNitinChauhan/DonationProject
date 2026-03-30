import React from 'react';

const Mission = () => {
  return (
    <section id="about" className="py-24 bg-cream-dark/30">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16 underline-offset-8 decoration-orange-500 decoration-2">
          <h2 className="font-heading text-4xl font-bold mb-4">Our Mission</h2>
          <div className="w-20 h-1 bg-orange-600 mx-auto rounded-full"></div>
        </div>

        <div className="glass-card p-10 rounded-3xl space-y-8">
          <div className="flex items-start gap-6 group hover:-translate-x-1 transition-transform cursor-default">
            <div className="w-12 h-12 bg-orange-600 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xl">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-lg font-medium leading-relaxed">
              We organize life-saving charity programs for children suffering from Kwashiorkor and severe malnutrition across underserved communities.
            </p>
          </div>
          
          <div className="flex items-start gap-6 group hover:-translate-x-1 transition-transform cursor-default">
            <div className="w-12 h-12 bg-orange-600 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xl">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-lg font-medium leading-relaxed">
              Every effort we make is dedicated to providing medical aid, nutritious food, and hope to the most vulnerable children.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;
