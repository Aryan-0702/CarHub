import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getMyCars, deleteCar } from '../services/api';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { 
  LayoutDashboard, Car, TrendingUp, DollarSign, 
  Settings, Trash2, Edit3, ExternalLink, Plus 
} from 'lucide-react';

const Dashboard = () => {
  const [myCars, setMyCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyCars();
  }, []);

  const fetchMyCars = async () => {
    try {
      setLoading(true);
      const { data } = await getMyCars();
      setMyCars(data.cars);
    } catch (err) {
      toast.error('Failed to load your listings');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this listing?')) return;
    try {
      await deleteCar(id);
      setMyCars(myCars.filter(car => car._id !== id));
      toast.success('Listing deleted');
    } catch (err) {
      toast.error('Delete failed');
    }
  };

  const totalValue = myCars.reduce((sum, car) => sum + car.price, 0);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
            <LayoutDashboard className="text-primary" />
            Seller <span className="text-primary">Dashboard</span>
          </h1>
          <p className="text-slate-400 font-medium">Manage your active listings and track your performance.</p>
        </div>
        <Link 
          to="/cars/add" 
          className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-primary/20 flex items-center gap-2 hover:scale-105 active:scale-95"
        >
          <Plus size={20} /> List New Car
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="glass-card p-8 rounded-[35px] border-slate-700/50 bg-primary/5">
          <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-4">
            <Car size={28} />
          </div>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-1">Total Listings</p>
          <h3 className="text-4xl font-black">{myCars.length} Cars</h3>
        </div>
        
        <div className="glass-card p-8 rounded-[35px] border-slate-700/50">
          <div className="w-14 h-14 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center mb-4">
            <DollarSign size={28} />
          </div>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-1">Inventory Value</p>
          <h3 className="text-4xl font-black">₹{totalValue.toLocaleString('en-IN')}</h3>
        </div>

        <div className="glass-card p-8 rounded-[35px] border-slate-700/50">
          <div className="w-14 h-14 bg-green-500/10 text-green-500 rounded-2xl flex items-center justify-center mb-4">
            <TrendingUp size={28} />
          </div>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-1">Status</p>
          <h3 className="text-4xl font-black text-green-500">Active</h3>
        </div>
      </div>

      <div className="glass-card rounded-[40px] overflow-hidden border-slate-700/50">
        <div className="p-8 border-b border-slate-800 flex items-center justify-between">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Settings size={22} className="text-slate-500" />
            My Active Listings
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-900/50 text-slate-500 text-left">
              <tr>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-xs">Vehicle</th>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-xs">Price</th>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-xs">Posted</th>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-xs">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              <AnimatePresence>
                {myCars.map((car) => (
                  <motion.tr 
                    key={car._id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="hover:bg-slate-800/20 transition-colors group"
                  >
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <img 
                          src={(car.imageUrls && car.imageUrls.length > 0) ? car.imageUrls[0] : 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=200'} 
                          className="w-16 h-16 rounded-xl object-cover shadow-lg group-hover:scale-105 transition-transform" 
                        />
                        <div>
                          <p className="font-bold text-lg leading-none mb-1">{car.brand} {car.model}</p>
                          <p className="text-slate-500 text-sm font-medium uppercase tracking-tighter">{car.year} • {car.fuelType}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <p className="text-xl font-black text-primary">₹{car.price.toLocaleString('en-IN')}</p>
                    </td>
                    <td className="px-8 py-6 text-slate-400 font-medium">
                      {new Date(car.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        <Link 
                          to={`/cars/${car._id}`} 
                          className="p-3 bg-slate-800 hover:bg-white hover:text-black rounded-xl transition-all"
                          title="View"
                        >
                          <ExternalLink size={18} />
                        </Link>
                        <Link 
                          to={`/cars/${car._id}/edit`} 
                          className="p-3 bg-slate-800 hover:bg-primary rounded-xl transition-all"
                          title="Edit"
                        >
                          <Edit3 size={18} />
                        </Link>
                        <button 
                          onClick={() => handleDelete(car._id)}
                          className="p-3 bg-slate-800 hover:bg-red-500 rounded-xl transition-all"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {myCars.length === 0 && !loading && (
          <div className="py-20 text-center flex flex-col items-center">
            <Car size={60} className="text-slate-700 mb-6" />
            <h3 className="text-2xl font-bold mb-2">No active listings</h3>
            <p className="text-slate-500">You haven't listed any cars for sale yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
