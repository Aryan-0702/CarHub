import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getWishlistItems } from '../services/api';
import CarCard from '../components/CarCard';
import { Heart, Search, Loader2 } from 'lucide-react';

const Wishlist = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      const { data } = await getWishlistItems();
      setItems(data.wishlist.map(item => item.carId));
    } catch (err) {
      console.error('Failed to fetch wishlist', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
          <Heart className="text-red-500 fill-red-500" />
          My <span className="text-primary">Favorites</span>
        </h1>
        <p className="text-slate-400 font-medium">Your saved cars all in one place. Found something you like?</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass-card rounded-[40px] h-[450px] animate-pulse bg-slate-800/40 p-10">
              <div className="w-full h-56 bg-slate-700/50 rounded-3xl mb-6 shadow-inner" />
              <div className="h-6 w-2/3 bg-slate-700/50 rounded-full mb-4" />
              <div className="h-4 w-1/2 bg-slate-700/50 rounded-full mb-8" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {items.map((car) => (
              <CarCard key={car._id} car={car} />
            ))}
          </AnimatePresence>
        </div>
      )}

      {items.length === 0 && !loading && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <div className="bg-slate-800/40 p-12 rounded-[50px] border border-dashed border-slate-700">
            <Heart size={60} className="text-red-500/30 mb-6 mx-auto" />
            <h3 className="text-2xl font-bold mb-2">Wishlist is empty</h3>
            <p className="text-slate-500 max-w-sm mb-10">Start browsing our listings and hit the heart icon to save cars you're interested in.</p>
            <motion.a 
              href="/"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-primary hover:bg-primary-dark text-white rounded-2xl font-black transition-all shadow-xl shadow-primary/20 inline-block"
            >
              Browse Cars
            </motion.a>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Wishlist;
