import React from 'react';
import donateQr from '../assets/donation.jpeg';

const Donate = () => {
  return (
    <section id="donate" className="py-24 bg-cream">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="glass-card p-12 rounded-[3rem] text-center border-orange-500/20">
          <span className="section-tag mb-6">Donate Now</span>
          <h2 className="font-heading text-4xl font-bold mb-6 text-brown-900">Please Help, Save a Child's Life</h2>
          <p className="text-brown-500 mb-12 max-w-xl mx-auto">
            Scan the QR code below to make a secure donation via Google Pay and directly contribute to saving a child from malnutrition.
          </p>

          <div className="relative inline-block group">
             <div className="absolute -inset-4 bg-orange-500/10 rounded-3xl blur-2xl group-hover:bg-orange-500/20 transition-all"></div>
             <div className="relative bg-white p-6 rounded-2xl shadow-xl">
               {/* Simplified QR Code placeholder */}
               <div className="w-64 h-64 bg-cream-dark/20 rounded-xl flex items-center justify-center border-2 border-dashed border-brown-900/10">
                 <img 
                   src={donateQr} 
                   alt="QR Code" 
                   className="w-full h-full p-2"
                 />
               </div>
               <div className="mt-6 space-y-2">
                 <div className="font-bold text-brown-900 text-lg">Scan to Donate via Google Pay</div>
                 <div className="text-orange-600 font-mono text-sm font-bold bg-orange-50 py-1 px-4 rounded-full inline-block">
                   UPI ID: katariyakrunal121@okhdfcbank
                 </div>
               </div>
             </div>
          </div>

          <div className="mt-12 flex items-center justify-center gap-2 text-brown-500 italic">
            <span className="text-orange-600">🙏</span> Thank you for your generosity
          </div>
        </div>
      </div>
    </section>
  );
};

export default Donate;
