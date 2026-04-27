import React from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Tag, Car } from 'lucide-react';

const HeroSection = () => {
  return (
    <div className="relative py-20 px-6 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 -left-20 w-96 h-96 bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-secondary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 relative z-10">
        <div className="flex-1 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-full font-bold text-sm uppercase tracking-widest mb-6 inline-block">
              Premium Car Marketplace
            </span>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1]">
              Find your <span className="gradient-text">dream ride</span> in minutes.
            </h1>
            <p className="text-xl text-slate-400 mb-10 max-w-xl">
              The world's most trusted platform for buying and selling cars. 
              Explore thousands of verified listings with best-in-market prices.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="flex-1 hidden lg:block"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="relative group">
             <div className="absolute inset-0 bg-primary/20 blur-3xl group-hover:bg-primary/30 transition-all rounded-full scale-75" />
             <img 
               src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=1000" 
               alt="Luxury Car" 
               className="relative z-10 rounded-[40px] shadow-2xl hover:scale-105 transition-transform duration-700 object-cover h-[400px] w-full"
             />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
