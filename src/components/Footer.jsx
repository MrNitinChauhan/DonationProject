import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-brown-900 text-cream py-16 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center text-white font-bold">❤</div>
              <span className="font-heading text-2xl font-bold tracking-tight">SAVE LIVES</span>
            </div>
            <p className="text-cream/60 max-w-md leading-relaxed">
              We are a dedicated non-profit organization focused on eradicating malnutrition and providing healthcare to children in need. Together, we can build a future where no child goes to bed hungry.
            </p>
          </div>
          
          <div>
            <h4 className="font-heading text-lg font-bold mb-6 text-white text-orange-400">Quick Links</h4>
            <ul className="space-y-4 text-cream/70">
              <li><a href="#about" className="hover:text-orange-400 transition-colors">Our Mission</a></li>
              <li><a href="#impact" className="hover:text-orange-400 transition-colors">Impact Stories</a></li>
              <li><a href="#donate" className="hover:text-orange-400 transition-colors">Donate Now</a></li>
              {/* <li><a href="#" className="hover:text-orange-400 transition-colors">Volunteer</a></li> */}
            </ul>
          </div>

          {/* <div>
            <h4 className="font-heading text-lg font-bold mb-6 text-white text-orange-400">Contact Us</h4>
            <ul className="space-y-4 text-cream/70 text-sm">
              <li className="flex items-center gap-3">
                <span className="text-orange-400">📍</span> 123 Care Street, Hope Valley
              </li>
              <li className="flex items-center gap-3">
                <span className="text-orange-400">📞</span> +1 (234) 567-890
              </li>
              <li className="flex items-center gap-3">
                <span className="text-orange-400">✉</span> contact@savelives.org
              </li>
            </ul>
          </div> */}
        </div>
        
        <div className="pt-12 border-t border-white/5 text-center text-cream/40 text-sm">
          <p>© {new Date().getFullYear()} Save Lives. All rights reserved. For college project purposes.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
