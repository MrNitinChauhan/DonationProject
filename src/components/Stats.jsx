import React from 'react';

const Stats = () => {
  const stats = [
    { label: 'Children Helped', value: '2,400+', icon: '👶' },
    { label: 'Communities Served', value: '15+', icon: '🏡' },
    { label: 'Funds Reach Children', value: '100%', icon: '👥' },
  ];

  return (
    <section className="py-24 bg-brown-900 overflow-hidden relative">
       {/* Decorative blur */}
       <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
       <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

       <div className="container mx-auto px-6 relative z-10">
         <div className="text-center mb-16 underline-offset-8 decoration-orange-500 decoration-2">
            <span className="section-tag bg-orange-600/20 text-orange-400 border border-orange-600/30">Be the Change</span>
            <h2 className="font-heading text-4xl font-bold text-white mb-6">Your Kindness Saves Lives</h2>
            <p className="text-cream/70 max-w-2xl mx-auto leading-relaxed">
              Your small act of kindness can save a child's life — together, we have the power to end preventable suffering. Join thousands of compassionate donors today.
            </p>
         </div>

         <div className="grid md:grid-cols-3 gap-8">
           {stats.map((stat, idx) => (
             <div key={idx} className="glass-card bg-white/5 border-white/10 p-10 rounded-3xl text-center group hover:bg-white/10 transition-all duration-500">
               <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{stat.icon}</div>
               <div className="text-5xl font-heading font-black text-white mb-2 tracking-tight">{stat.value}</div>
               <div className="text-orange-400 font-bold uppercase tracking-widest text-xs">{stat.label}</div>
             </div>
           ))}
         </div>
       </div>
    </section>
  );
};

export default Stats;
