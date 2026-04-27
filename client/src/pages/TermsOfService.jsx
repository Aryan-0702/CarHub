import React from 'react';
import { motion } from 'framer-motion';
import { Scale, FileText, CheckCircle2, AlertCircle, Info, ShieldCheck, HelpCircle } from 'lucide-react';

const TermsOfService = () => {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: "By accessing CarHub, you agree to follow our rules and guidelines. If you do not agree, please do not use our services."
    },
    {
      title: "2. User Registration",
      content: "Users must provide accurate information when registering. You are responsible for maintaining the security of your account credentials."
    },
    {
      title: "3. Listing Rules",
      content: "You may only list vehicles you own or have permission to sell. All photos and descriptions must accurately represent the current condition."
    },
    {
      title: "4. No Liability for Transactions",
      content: "CarHub is a marketplace platform. We do not own, inspect, or guarantee any vehicle listed. All transactions are purely between buyers and sellers."
    },
    {
      title: "5. Prohibited Conduct",
      content: "Fraud, harassment, and listing illegal items are strictly forbidden. We reserve the right to ban users who violate these policies."
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-slate-800/50 text-slate-300 rounded-2xl font-bold text-sm uppercase tracking-widest mb-6 border border-slate-700">
            <Scale size={18} className="text-primary" /> Legal Center
          </div>
          <h1 className="text-5xl font-black mb-6">Terms of <span className="text-primary">Service</span></h1>
          <p className="text-slate-400 text-xl font-medium">Last updated: April 2026</p>
        </motion.div>

        <div className="glass-card rounded-[50px] p-12 border-slate-800 bg-slate-900/30 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-5">
             <FileText size={200} />
          </div>
          
          <div className="space-y-12 relative z-10">
             {sections.map((section, idx) => (
                <div key={idx} className="group">
                   <h3 className="text-2xl font-bold mb-4 flex items-center gap-4 text-white">
                      <span className="text-primary group-hover:scale-110 transition-transform">
                         <AlertCircle size={22} />
                      </span>
                      {section.title}
                   </h3>
                   <p className="text-slate-400 text-lg leading-relaxed pl-9">
                      {section.content}
                   </p>
                </div>
             ))}
          </div>

          <div className="mt-16 pt-10 border-t border-slate-800">
             <div className="bg-primary/5 p-8 rounded-[30px] border border-primary/10 flex flex-col md:flex-row items-center gap-8">
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center shrink-0">
                   <ShieldCheck className="text-primary" size={32} />
                </div>
                <div>
                   <h4 className="text-xl font-bold mb-2">Need clarification?</h4>
                   <p className="text-slate-400 leading-relaxed">
                      Questions regarding our terms? Send us an email at 
                      <a href="mailto:legal@carhub.com" className="text-primary font-bold ml-1 hover:underline">legal@carhub.com</a>. 
                      Our legal team will respond within 2-3 business days.
                   </p>
                </div>
             </div>
          </div>
        </div>

        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           className="mt-12 text-center text-slate-500 text-sm italic"
        >
           By using CarHub, you also agree to our <a href="/privacy" className="hover:text-primary underline">Privacy Policy</a> and <a href="/safety-tips" className="hover:text-primary underline">Safety Guidelines</a>.
        </motion.div>
      </div>
    </div>
  );
};

export default TermsOfService;
