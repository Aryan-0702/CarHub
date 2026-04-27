import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Eye, Database, Lock, Mail, ChevronRight, CheckCircle2 } from 'lucide-react';

const PrivacyPolicy = () => {
  const points = [
    {
      icon: <Database className="text-primary" />,
      title: "Data Collection",
      content: "We collect your name, email, and car listing details to provide our marketplace services. We never sell your data."
    },
    {
      icon: <Eye className="text-secondary" />,
      title: "Data Usage",
      content: "Your contact details are shared only with potential buyers to facilitate transactions and car viewings."
    },
    {
      icon: <Lock className="text-green-500" />,
      title: "Security",
      content: "We use industry-standard encryption to protect your account credentials and personal information."
    },
    {
      icon: <Mail className="text-amber-500" />,
      title: "Communications",
      content: "We send essential service notifications, like a new message about your listing or security alerts."
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20 bg-black">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-6 py-2 bg-primary/10 text-primary rounded-full font-bold text-sm uppercase tracking-widest mb-6 shadow-xl shadow-primary/5">
            <ShieldCheck size={18} /> Privacy Center
          </div>
          <h1 className="text-5xl font-black mb-6">Privacy <span className="text-primary">Policy</span></h1>
          <p className="text-slate-400 text-xl font-medium">Protecting your digital footprint at CarHub.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
           {points.map((point, idx) => (
              <motion.div
                 key={idx}
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: idx * 0.1 }}
                 className="glass-card p-8 rounded-[40px] border-slate-800 bg-slate-900/40 hover:border-primary/20 transition-all group"
              >
                 <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    {point.icon}
                 </div>
                 <h3 className="text-2xl font-bold mb-4">{point.title}</h3>
                 <p className="text-slate-400 text-lg leading-relaxed">
                    {point.content}
                 </p>
              </motion.div>
           ))}
        </div>

        <div className="glass-card rounded-[50px] p-12 border-slate-800 bg-slate-900/50">
           <h2 className="text-3xl font-black mb-10 text-center flex items-center justify-center gap-4">
              <CheckCircle2 className="text-primary" size={32} />
              Your Rights & Control
           </h2>
           
           <div className="space-y-8">
              <div className="flex gap-6 items-start">
                 <div className="mt-2 text-primary">
                    <ChevronRight size={24} />
                 </div>
                 <div>
                    <h4 className="font-bold text-xl mb-2">Request Data Access</h4>
                    <p className="text-slate-400 text-lg">You can request all your stored personal data at any time from your account settings.</p>
                 </div>
              </div>
              <div className="flex gap-6 items-start">
                 <div className="mt-2 text-primary">
                    <ChevronRight size={24} />
                 </div>
                 <div>
                    <h4 className="font-bold text-xl mb-2">Right to Erasure</h4>
                    <p className="text-slate-400 text-lg">You can delete your account and all associated car listings permanently from our servers.</p>
                 </div>
              </div>
              <div className="flex gap-6 items-start">
                 <div className="mt-2 text-primary">
                    <ChevronRight size={24} />
                 </div>
                 <div>
                    <h4 className="font-bold text-xl mb-2">Data Portability</h4>
                    <p className="text-slate-400 text-lg">We provide your data in JSON format so you can move your listings wherever you want.</p>
                 </div>
              </div>
           </div>

           <div className="mt-16 text-center pt-10 border-t border-slate-800">
              <p className="text-slate-500 mb-4">Have questions about how we handle your data?</p>
              <a href="mailto:privacy@carhub.com" className="text-primary font-bold text-xl hover:underline">privacy@carhub.com</a>
           </div>
        </div>

        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           className="mt-20 text-center text-slate-500 text-sm flex items-center justify-center gap-3 bg-slate-800/10 p-4 rounded-2xl"
        >
           <Lock size={14} /> CarHub uses advanced AES-256 bit encryption for all personal data.
        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
