import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, CheckCircle2, XCircle, ShieldCheck, MapPin, Phone, DollarSign, Lock } from 'lucide-react';

const SafetyTips = () => {
  const dos = [
    "Always meet in a safe, public place like a busy parking lot or petrol pump.",
    "Verify the seller's identity and vehicle documents in person.",
    "Perform a thorough technical inspection and test drive during daylight.",
    "Go with a friend or family member for the viewing.",
    "Transfer funds only after the physical handover of the vehicle and keys."
  ];

  const donts = [
    "Never send money in advance (booking amount) before seeing the car.",
    "Avoid sharing your OTP or personal bank details with anyone.",
    "Don't meet at night or in isolated locations.",
    "Watch out for deals that seem 'too good to be true'.",
    "Don't ignore missing service history or mismatched engine/chassis numbers."
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 text-secondary rounded-full font-bold text-sm uppercase tracking-widest mb-6 border border-secondary/20">
            <ShieldAlert size={16} /> Security Center
          </div>
          <h1 className="text-5xl font-black mb-6 leading-tight">Your <span className="text-secondary text-primary">Safety</span> Matters</h1>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto">
            At CarHub, we prioritize your security. Follow these guidelines for a safe and hassle-free transaction.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 rounded-[40px] border-green-500/20 bg-green-500/5"
          >
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-green-500">
              <CheckCircle2 size={24} /> Do's
            </h3>
            <ul className="space-y-6">
              {dos.map((item, idx) => (
                <li key={idx} className="flex gap-4 text-slate-300 font-medium">
                  <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center shrink-0 mt-1">
                    <CheckCircle2 size={14} className="text-white" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 rounded-[40px] border-red-500/20 bg-red-500/5"
          >
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-red-500">
              <XCircle size={24} /> Don'ts
            </h3>
            <ul className="space-y-6">
              {donts.map((item, idx) => (
                <li key={idx} className="flex gap-4 text-slate-300 font-medium">
                  <div className="w-6 h-6 rounded-full bg-red-500 flex items-center justify-center shrink-0 mt-1">
                    <XCircle size={14} className="text-white" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="glass-card p-12 rounded-[50px] border-slate-800 bg-slate-900/50">
           <h2 className="text-3xl font-black mb-10 text-center">Safety Icons Cheat Sheet</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div className="flex gap-6 items-start">
                 <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center shrink-0">
                    <MapPin className="text-primary" size={32} />
                 </div>
                 <div>
                    <h4 className="font-bold text-xl mb-2">Public Location</h4>
                    <p className="text-slate-400">Never meet in isolated areas. Use shopping malls or petrol stations.</p>
                 </div>
              </div>
              <div className="flex gap-6 items-start">
                 <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center shrink-0">
                    <DollarSign className="text-primary" size={32} />
                 </div>
                 <div>
                    <h4 className="font-bold text-xl mb-2">Secure Payments</h4>
                    <p className="text-slate-400">Only pay after seeing the car. Beware of fake bank notifications.</p>
                 </div>
              </div>
              <div className="flex gap-6 items-start">
                 <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center shrink-0">
                    <Phone className="text-primary" size={32} />
                 </div>
                 <div>
                    <h4 className="font-bold text-xl mb-2">Phone Verification</h4>
                    <p className="text-slate-400">Speak with the owner on call before meeting to gauge sincerity.</p>
                 </div>
              </div>
              <div className="flex gap-6 items-start">
                 <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center shrink-0">
                    <ShieldCheck className="text-primary" size={32} />
                 </div>
                 <div>
                    <h4 className="font-bold text-xl mb-2">Document Check</h4>
                    <p className="text-slate-400">Ensure the RC name matches the seller's ID card.</p>
                 </div>
              </div>
           </div>
        </div>

        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           className="mt-20 p-10 bg-slate-800/30 rounded-[40px] border border-slate-700 text-center"
        >
           <p className="text-lg text-slate-400">
             Encountered a suspicious listing? 
             <a href="mailto:fraud@carhub.com" className="text-primary font-bold ml-2 hover:underline">Report it immediately</a>. 
             Our team investigates reports within 24 hours.
           </p>
        </motion.div>
      </div>
    </div>
  );
};

export default SafetyTips;
