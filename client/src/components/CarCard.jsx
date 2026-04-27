import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, MapPin, Fuel, Calendar, ArrowRight, Gauge, Star } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';

const CarCard = ({ car }) => {
  const { wishlist, toggleWishlist } = useWishlist();
  const isWishlisted = wishlist.includes(car._id);

  const displayImage = (car.imageUrls && car.imageUrls.length > 0) 
    ? car.imageUrls[0] 
    : 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800';

  const isUltraLuxury = car.price >= 10000000;
  const isLuxury = car.price >= 5000000 && car.price < 10000000;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -12 }}
      className={`glass-card rounded-[40px] overflow-hidden flex flex-col group h-full transition-all duration-500 ${
        car.isFeatured || isUltraLuxury ? 'ring-2 ring-primary/40 shadow-2xl shadow-primary/10 bg-primary/[0.03]' : ''
      }`}
    >
      <div className="relative h-60 overflow-hidden">
        <img
          src={displayImage}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        <div className="absolute top-5 right-5 z-10 font-bold">
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(car._id);
            }}
            className={`p-3.5 rounded-2xl backdrop-blur-md transition-all shadow-xl ${
              isWishlisted 
                ? 'bg-red-500 text-white scale-110' 
                : 'bg-black/30 text-white hover:bg-white hover:text-red-500'
            }`}
          >
            <Heart size={22} fill={isWishlisted ? "currentColor" : "none"} />
          </button>
        </div>

        <div className="absolute top-5 left-5 flex flex-col gap-2 z-10">
          {car.isFeatured && (
            <div className="bg-primary text-white font-black px-4 py-2 rounded-xl text-[10px] uppercase tracking-widest shadow-xl flex items-center gap-2 group-hover:animate-pulse">
              <Star size={14} fill="currentColor" /> Featured
            </div>
          )}
          {isUltraLuxury && (
            <div className="bg-amber-500 text-black font-black px-4 py-2 rounded-xl text-[10px] uppercase tracking-widest shadow-xl flex items-center gap-2 border border-amber-400">
               Ultra Luxury
            </div>
          )}
          {isLuxury && (
            <div className="bg-slate-200 text-black font-black px-4 py-2 rounded-xl text-[10px] uppercase tracking-widest shadow-xl flex items-center gap-2">
               Luxury Car
            </div>
          )}
        </div>

        {car.isSold && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-20">
            <div className="bg-secondary text-black font-black px-6 py-2 rounded-xl text-lg uppercase tracking-tighter shadow-2xl rotate-12">
              Sold Out
            </div>
          </div>
        )}

        <div className="absolute bottom-5 left-5 bg-black/40 backdrop-blur-md text-white px-4 py-1.5 rounded-xl text-xs flex items-center gap-2 font-semibold shadow-xl border border-white/10">
          <MapPin size={14} className="text-primary" />
          {car.location.split(',')[0]}
        </div>
      </div>

      <div className="p-8 flex flex-col flex-grow relative">
        <div className="flex justify-between items-center mb-3">
          <span className="text-primary font-black uppercase text-[10px] tracking-widest">{car.brand}</span>
          <div className="flex items-center gap-1.5 text-slate-400 font-bold text-xs">
            <Calendar size={14} className="text-slate-500" />
            {car.year}
          </div>
        </div>
        
        <h3 className="text-2xl font-black mb-6 group-hover:text-primary transition-colors leading-tight">
          {car.brand} {car.model}
        </h3>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="flex items-center gap-2.5 text-slate-400 text-xs bg-slate-800/40 p-3 rounded-2xl border border-white/5">
            <Fuel size={16} className="text-primary" />
            <span className="font-semibold">{car.fuelType}</span>
          </div>
          <div className="flex items-center gap-2.5 text-slate-400 text-xs bg-slate-800/40 p-3 rounded-2xl border border-white/5">
            <Gauge size={16} className="text-primary" />
            <span className="font-semibold">{Number(car.mileage).toLocaleString('en-IN')} km</span>
          </div>
        </div>

        <div className="mt-auto pt-6 border-t border-slate-800/50 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1 leading-none">Price Tag</span>
            <span className="text-3xl font-black text-white leading-none">₹{car.price.toLocaleString('en-IN')}</span>
          </div>
          <Link
            to={`/cars/${car._id}`}
            className="bg-slate-800 hover:bg-primary shadow-lg hover:shadow-primary/20 text-white p-4 rounded-2xl transition-all group-hover:translate-x-2"
          >
            <ArrowRight size={24} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default CarCard;
