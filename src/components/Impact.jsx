import React from 'react';
import MarasmusImg from '../assets/Marasmus.jpeg';
import MalnutritionImg from '../assets/malnutrition.jpeg';
import AidImg from '../assets/aid.jpeg';

const Impact = () => {
  return (
    <section id="impact" className="py-24 overflow-hidden bg-cream">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl font-bold mb-4">The Reality We Must Change</h2>
          <div className="w-20 h-1 bg-orange-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-12 gap-8">
          {/* Main Large Card */}
          <div className="md:col-span-6 relative group overflow-hidden rounded-3xl shadow-xl h-[600px]">
             <img 
               src={MalnutritionImg} 
               className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
               alt="Malnutrition & Kwashiorkor" 
             />
             <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent"></div>
             <div className="absolute bottom-0 p-10">
               <h3 className="text-orange-400 font-bold text-xs tracking-widest uppercase mb-3 px-2 border-l-2 border-orange-500">
                 Malnutrition & Kwashiorkor
               </h3>
               <p className="text-white text-xl font-medium leading-tight mb-4">
                 A child affected by severe malnutrition — Kwashiorkor causes swollen bellies, stunted growth, and life-threatening weakness.
               </p>
             </div>
          </div>

          {/* Side Cards Wrapper */}
          <div className="md:col-span-6 flex flex-col gap-8">
            <div className="relative group overflow-hidden rounded-3xl shadow-xl h-[285px]">
               <img 
                 src={AidImg} 
                 className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
                 alt="Humanitarian Aid" 
               />
               <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent"></div>
               <div className="absolute bottom-0 p-8">
                 <h3 className="text-orange-400 font-bold text-xs tracking-widest uppercase mb-2">
                   Humanitarian Aid in Action
                 </h3>
                 <p className="text-white font-medium">
                   Aid workers providing medical care and nourishment to children in desperate need across underserved communities.
                 </p>
               </div>
            </div>

            <div className="relative group overflow-hidden rounded-3xl shadow-xl h-[285px]">
               <img 
                 src={MarasmusImg} 
                 className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
                 alt="Marasmus" 
               />
               <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent"></div>
               <div className="absolute bottom-0 p-8">
                 <h3 className="text-orange-400 font-bold text-xs tracking-widest uppercase mb-2">
                   Marasmus
                 </h3>
                 <p className="text-white font-medium text-sm leading-snug">
                   Marasmus is a severe form of protein-energy malnutrition where a child's body wastes away due to extreme lack of calories and nutrients. Affected children suffer extreme weight loss, muscle wasting, and persistent hunger, and face a high risk of life-threatening infections.
                 </p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;
