import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, CheckCircle2, Search, DollarSign, PenTool, ShieldCheck, FileCheck, ChevronRight } from 'lucide-react';

const BuyingGuide = () => {
  const steps = [
    {
      icon: <Search className="text-primary" size={32} />,
      title: "1. Search Your Perfect Car",
      desc: "Use our advanced filters to browse through thousands of verified listings. Filter by price, brand, fuel type, and city to narrow down your dream ride."
    },
    {
      icon: <DollarSign className="text-secondary" size={32} />,
      title: "2. Set a Realistic Budget",
      desc: "Consider not just the purchase price but also insurance, taxes, and maintenance. We provide an EMI calculator on every car details page to help you plan."
    },
    {
      icon: <PenTool className="text-amber-500" size={32} />,
      title: "3. Inspection & Test Drive",
      desc: "Always meet in a safe, public place. Check for any body damage, engine noises, and ensure the test drive covers different speeds."
    },
    {
      icon: <FileCheck className="text-green-500" size={32} />,
      title: "4. Verify Documents",
      desc: "Check the RC, insurance papers, pollution certificate, and service history. Ensure there are no pending challans on the vehicle."
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full font-bold text-sm uppercase tracking-widest mb-6">
            <BookOpen size={16} /> Guidelines
          </div>
          <h1 className="text-5xl font-black mb-6 leading-tight">Master the <span className="text-primary">Buying Process</span></h1>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto">
            Our comprehensive guide designed to help you make an informed and confident decision when purchasing your next car.
          </p>
        </motion.div>

        <div className="space-y-8">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-8 rounded-[40px] border-slate-800 hover:border-primary/30 transition-all group"
            >
              <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                <div className="w-20 h-20 bg-slate-900 rounded-3xl flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3 flex items-center gap-3">
                    {step.title}
                    <ChevronRight size={18} className="text-slate-700 group-hover:text-primary transition-colors" />
                  </h3>
                  <p className="text-slate-400 text-lg leading-relaxed">{step.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 p-12 bg-primary/5 rounded-[50px] border border-primary/20 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <ShieldCheck size={160} />
          </div>
          <h2 className="text-3xl font-black mb-6">Ready to find your ride?</h2>
          <p className="text-slate-400 text-lg mb-10 max-w-lg mx-auto">
            Browse our latest verified listings and start your journey today. 
            All listings on CarHub undergo our basic identity verification.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/" className="bg-primary hover:bg-primary-dark text-white px-10 py-5 rounded-2xl font-bold transition-all shadow-xl shadow-primary/20 hover:scale-105 active:scale-95">
              Explore All Cars
            </a>
            <a href="/safety-tips" className="bg-slate-800 hover:bg-slate-700 text-white px-10 py-5 rounded-2xl font-bold transition-all border border-slate-700 hover:border-primary/50">
              Read Safety Tips
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BuyingGuide;
