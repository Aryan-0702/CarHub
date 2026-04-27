import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import FilterBar from '../components/FilterBar';
import CarCard from '../components/CarCard';
import { getCars } from '../services/api';
import { Search, Car, RefreshCw } from 'lucide-react';

const Home = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    keyword: '',
    brand: '',
    fuelType: '',
    sort: 'newest',
  });

  useEffect(() => {
    fetchCars();
  }, [filters]);

  const fetchCars = async () => {
    try {
      setLoading(true);
      const { data } = await getCars(filters);
      setCars(data.cars);
    } catch (err) {
      console.error('Failed to fetch cars', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-20 overflow-x-hidden">
      <HeroSection />

      <div className="max-w-7xl mx-auto px-4 mt-12">
        <FilterBar filters={filters} setFilters={setFilters} />

        <div className="flex items-center justify-between px-4 mb-8">
          <div>
            <h2 className="text-3xl font-black flex items-center gap-3">
              <Car className="text-primary" /> 
              Available Listings
            </h2>
            <p className="text-slate-500 font-medium">Found {cars.length} cars matching your criteria</p>
          </div>
          <button 
            onClick={fetchCars}
            className="p-3 bg-slate-800 hover:bg-slate-700 rounded-2xl transition-colors text-slate-400 hover:text-white"
            title="Refresh"
          >
            <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="glass-card rounded-[40px] h-[450px] animate-pulse flex flex-col p-8 bg-slate-800/40">
                <div className="w-full h-56 bg-slate-700/50 rounded-3xl mb-6 shadow-inner" />
                <div className="h-6 w-2/3 bg-slate-700/50 rounded-full mb-4" />
                <div className="h-4 w-1/2 bg-slate-700/50 rounded-full mb-8" />
                <div className="h-12 w-full bg-slate-700/50 rounded-2xl mt-auto" />
              </div>
            ))}
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4"
          >
            <AnimatePresence mode='popLayout'>
              {cars.map((car) => (
                <CarCard key={car._id} car={car} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {!loading && cars.length === 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="bg-slate-800/50 p-10 rounded-[40px] border border-dashed border-slate-700">
              <Search size={60} className="text-slate-600 mb-6 mx-auto" />
              <h3 className="text-2xl font-bold mb-2">No cars found</h3>
              <p className="text-slate-500 max-w-sm">We couldn't find any listings matching your current filters. Try clearing some selections.</p>
              <button 
                onClick={() => setFilters({ keyword: '', brand: '', fuelType: '', sort: 'newest' })}
                className="mt-8 px-8 py-3 bg-primary hover:bg-primary-dark text-white rounded-2xl font-bold transition-all shadow-xl shadow-primary/20"
              >
                Clear all filters
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Home;
