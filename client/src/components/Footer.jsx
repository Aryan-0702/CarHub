import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Car, Globe, Send, 
  Mail, Phone, MapPin, ExternalLink, ShieldCheck 
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-slate-800 bg-slate-900/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-primary p-2 rounded-xl group-hover:rotate-12 transition-transform">
                <Car className="text-white" size={24} />
              </div>
              <span className="text-2xl font-bold tracking-tight">Car<span className="text-primary">Hub</span></span>
            </Link>
            <p className="text-slate-400 leading-relaxed">
              Find your perfect ride or sell your vehicle at the best market price. 
              The world's most trusted premium car marketplace.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 bg-slate-800 hover:bg-primary rounded-lg text-slate-400 hover:text-white transition-all">
                <Globe size={18} />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-primary rounded-lg text-slate-400 hover:text-white transition-all">
                <Send size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-slate-400 hover:text-primary transition-colors flex items-center gap-2"><ExternalLink size={14} /> Browse Cars</Link></li>
              <li><Link to="/cars/add" className="text-slate-400 hover:text-primary transition-colors flex items-center gap-2"><ExternalLink size={14} /> Sell Your Car</Link></li>
              <li><Link to="/wishlist" className="text-slate-400 hover:text-primary transition-colors flex items-center gap-2"><ExternalLink size={14} /> Your Wishlist</Link></li>
              <li><Link to="/dashboard" className="text-slate-400 hover:text-primary transition-colors flex items-center gap-2"><ExternalLink size={14} /> Seller Dashboard</Link></li>
            </ul>
          </div>

          {/* Guidelines */}
          <div>
            <h4 className="text-lg font-bold mb-6">Guidelines</h4>
            <ul className="space-y-4">
              <li><Link to="/buying-guide" className="text-slate-400 hover:text-primary transition-colors">Buying Guide</Link></li>
              <li><Link to="/safety-tips" className="text-slate-400 hover:text-primary transition-colors">Safety Tips</Link></li>
              <li><Link to="/terms" className="text-slate-400 hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="text-slate-400 hover:text-primary transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-400">
                <MapPin className="text-primary mt-1 flex-shrink-0" size={18} />
                <span>123 Car Street, Automotive City, NY 10001</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Phone className="text-primary flex-shrink-0" size={18} />
                <span>+1 (555) 012-3456</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Mail className="text-primary flex-shrink-0" size={18} />
                <span>support@carhub.com</span>
              </li>
              <li className="flex items-center gap-3 text-primary font-bold">
                <ShieldCheck size={18} />
                <span>Verified SEC Secured</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} CarHub Marketplace. All rights reserved. Designed with ❤️ for enthusiasts.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
