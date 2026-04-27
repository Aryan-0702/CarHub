import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import api, { getCar, deleteCar } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import toast from 'react-hot-toast';
import { 
  Heart, MapPin, Fuel, Calendar, User, Phone, 
  ChevronLeft, Trash2, Edit3, Share2, Info, CheckCircle2, 
  MessageCircle, Gauge, ChevronRight, Star
} from 'lucide-react';

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { wishlist, toggleWishlist } = useWishlist();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  const isWishlisted = wishlist.includes(id);

  useEffect(() => {
    fetchCarDetails();
  }, [id]);

  const fetchCarDetails = async () => {
    try {
      setLoading(true);
      const { data } = await getCar(id);
      setCar(data.car);
      setActiveImage(0);
    } catch (err) {
      toast.error('Car not found');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this listing?')) return;
    try {
      await deleteCar(id);
      toast.success('Listing deleted');
      navigate('/dashboard');
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  const openWhatsApp = () => {
    const number = car.contactNumber.replace(/\D/g, '');
    window.open(`https://wa.me/${number}?text=Hi, I'm interested in your ${car.brand} ${car.model} listed on CarHub.`, '_blank');
  };

  const handleChat = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to chat with seller');
      return navigate('/login');
    }
    try {
      const { data } = await api.post('/chat/conversation', {
        sellerId: car.userId._id,
        carId: id
      });
      navigate('/chat', { state: { conversationId: data.conversation._id } });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to start chat');
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-slate-400 font-bold animate-pulse">Loading car details...</p>
      </div>
    </div>
  );

  const isOwner = isAuthenticated && (user?.id || user?._id) === car.userId?._id;
  const isAdmin = user?.role === 'admin';
  const canManage = isOwner || isAdmin;
  const images = (car.imageUrls && car.imageUrls.length > 0) 
    ? car.imageUrls 
    : ['https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=1200'];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors group">
          <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Back to listings
        </Link>
         <div className="flex gap-4">
            {isAdmin && (
              <div className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2">
                 <ShieldCheck size={14} /> Admin Mode
              </div>
            )}
            {canManage && (
              <div className="flex gap-2">
                <Link to={`/cars/${id}/edit`} className="p-2.5 bg-slate-800 hover:bg-primary rounded-xl text-slate-100 transition-all flex items-center gap-2">
                  <Edit3 size={16} /> <span className="hidden sm:inline text-sm">Edit</span>
                </Link>
                <button onClick={handleDelete} className="p-2.5 bg-slate-800 hover:bg-red-500 rounded-xl text-slate-100 transition-all flex items-center gap-2">
                  <Trash2 size={16} /> <span className="hidden sm:inline text-sm">Delete</span>
                </button>
              </div>
            )}
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column: Gallery */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="relative rounded-[40px] overflow-hidden shadow-2xl bg-slate-900 aspect-video group">
             <AnimatePresence mode="wait">
               <motion.img 
                 key={activeImage}
                 initial={{ opacity: 0, scale: 1.1 }}
                 animate={{ opacity: 1, scale: 1 }}
                 exit={{ opacity: 0, scale: 0.9 }}
                 transition={{ duration: 0.4 }}
                 src={images[activeImage]} 
                 alt={car.model}
                 className="w-full h-full object-cover"
               />
             </AnimatePresence>
             
             <div className="absolute top-6 right-6 flex gap-3">
               <button 
                 onClick={() => toggleWishlist(car._id)}
                 className={`p-4 rounded-2xl backdrop-blur-md transition-all shadow-xl ${
                   isWishlisted ? 'bg-red-500 text-white' : 'bg-black/40 text-white hover:bg-white hover:text-red-500'
                 }`}
               >
                 <Heart size={24} fill={isWishlisted ? 'currentColor' : 'none'} />
               </button>
             </div>

             {car.isFeatured && (
               <div className="absolute top-6 left-6 bg-primary text-white font-black px-4 py-2 rounded-xl text-xs uppercase tracking-widest shadow-xl flex items-center gap-2 animate-pulse">
                 <Star size={14} fill="currentColor" /> Featured
               </div>
             )}
             
             {car.isSold && (
               <div className="absolute bottom-10 left-10 bg-secondary text-black font-black px-8 py-3 rounded-2xl text-xl uppercase tracking-tighter shadow-2xl">
                 Sold Out
               </div>
             )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative flex-shrink-0 w-32 h-20 rounded-2xl overflow-hidden border-2 transition-all ${
                    activeImage === idx ? 'border-primary scale-105 shadow-lg shadow-primary/20' : 'border-slate-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} className="w-full h-full object-cover" alt="thumbnail" />
                </button>
              ))}
            </div>
          )}

          <div className="glass-card rounded-[40px] p-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
             <div className="flex flex-col items-center text-center p-4 bg-slate-800/30 rounded-3xl">
               <Fuel size={24} className="text-primary mb-2" />
               <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">Fuel</p>
               <p className="font-bold text-sm">{car.fuelType}</p>
             </div>
             <div className="flex flex-col items-center text-center p-4 bg-slate-800/30 rounded-3xl">
               <Calendar size={24} className="text-primary mb-2" />
               <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">Year</p>
               <p className="font-bold text-sm">{car.year}</p>
             </div>
             <div className="flex flex-col items-center text-center p-4 bg-slate-800/30 rounded-3xl">
               <Gauge size={24} className="text-primary mb-2" />
               <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">Mileage</p>
               <p className="font-bold text-sm">{Number(car.mileage).toLocaleString('en-IN')} km</p>
             </div>
             <div className="flex flex-col items-center text-center p-4 bg-slate-800/30 rounded-3xl">
               <MapPin size={24} className="text-primary mb-2" />
               <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">Location</p>
               <p className="font-bold text-sm">{car.location.split(',')[0]}</p>
             </div>
          </div>
        </motion.div>

        {/* Right Column: Pricing & Content */}
        <motion.div
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           className="space-y-8"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <h1 className="text-5xl font-black leading-tight">{car.brand} {car.model}</h1>
              {car.price >= 10000000 && (
                <span className="bg-amber-500/20 text-amber-500 border border-amber-500/30 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">Ultra Luxury</span>
              )}
              {car.price >= 5000000 && car.price < 10000000 && (
                <span className="bg-slate-500/20 text-slate-300 border border-slate-500/30 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">Luxury</span>
              )}
            </div>
            
            <div className="flex items-center gap-6 mb-8">
               <div className="px-8 py-4 bg-primary/10 border border-primary/20 rounded-3xl flex flex-col">
                  <span className="text-sm text-primary font-bold uppercase tracking-widest mb-1">Asking Price</span>
                  <span className="text-4xl font-black text-white">₹{car.price.toLocaleString('en-IN')}</span>
               </div>
               <div className="hidden sm:flex flex-col">
                  <span className="text-slate-500 font-bold uppercase tracking-widest text-xs">Estimated EMI from</span>
                  <span className="text-xl font-bold text-slate-300">₹{Math.round(car.price / 48).toLocaleString('en-IN')} /mo</span>
               </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-bold flex items-center gap-3">
              <Info className="text-primary" />
              Full Description
            </h3>
            <p className="text-slate-400 text-lg leading-relaxed whitespace-pre-wrap bg-slate-800/30 p-8 rounded-[30px] border border-slate-700/50">
              {car.description}
            </p>
          </div>

          {/* New Contact Section */}
          <div className="glass-card rounded-[40px] p-8 border-primary/20 bg-primary/5 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-150 transition-transform">
               <Phone size={120} />
            </div>
            
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 relative z-10">
              <User size={20} className="text-primary" />
              Seller Contacts
            </h3>
            
            <div className="flex flex-col sm:flex-row gap-6 relative z-10">
               <div className="flex items-center gap-4 flex-grow">
                 <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center text-xl font-black text-primary shadow-inner uppercase">
                   {car.userId?.name?.[0]}
                 </div>
                 <div>
                   <p className="text-lg font-bold">{car.userId?.name}</p>
                   <p className="text-slate-500 font-medium flex items-center gap-1 text-sm">
                     Verified <CheckCircle2 size={12} className="text-green-500" />
                   </p>
                 </div>
               </div>
               
               <div className="flex flex-col md:flex-row gap-2">
                   <a href={`tel:${car.contactNumber}`} className="bg-slate-800 hover:bg-slate-700 text-white px-5 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 active:scale-95 border border-slate-700 text-sm">
                     <Phone size={18} className="text-primary" /> 
                     <span>Call</span>
                   </a>
                   <button 
                     onClick={openWhatsApp}
                     className="bg-[#25D366] hover:bg-[#20ba59] text-white px-5 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-green-500/10 flex items-center justify-center gap-2 hover:scale-105 active:scale-95 text-sm"
                   >
                     <MessageCircle size={18} />
                     <span>WhatsApp</span>
                   </button>
                   {!isOwner && (
                     <button 
                       onClick={handleChat}
                       className="bg-primary hover:bg-primary/90 text-white px-5 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-primary/10 flex items-center justify-center gap-2 hover:scale-105 active:scale-95 text-sm"
                     >
                       <MessageCircle size={18} />
                       <span>Chat</span>
                     </button>
                   )}
               </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-slate-800/50 flex items-center gap-4 text-slate-500 text-sm italic font-medium">
               <ShieldCheck size={16} className="text-green-500/50" />
               Your communication is protected under our safety guidelines. Always meet in public places.
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const ShieldCheck = ({ size, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>
);

export default CarDetails;
