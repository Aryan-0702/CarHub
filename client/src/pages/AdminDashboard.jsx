import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { 
  Users, Car, TrendingUp, Trash2, Edit3, 
  ShieldAlert, Search, RefreshCw, UserMinus, 
  ExternalLink, BarChart3, ShieldCheck
} from 'lucide-react';

const AdminDashboard = () => {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState('listings'); // 'listings' or 'users'
  const [listings, setListings] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!authLoading && !isAdmin) {
      toast.error('Access denied. Administrators only.');
      navigate('/');
    } else if (isAdmin) {
      fetchAdminData();
    }
  }, [isAdmin, authLoading]);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const [carsRes, usersRes] = await Promise.all([
        api.get('/cars'),
        api.get('/users')
      ]);
      setListings(carsRes.data.cars);
      setUsers(usersRes.data.users);
    } catch (err) {
      toast.error('Failed to load administrative data');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteListing = async (id) => {
    if (!window.confirm('Are you sure you want to delete this listing? This action is permanent.')) return;
    try {
      await api.delete(`/cars/${id}`);
      toast.success('Listing removed successfully');
      setListings(listings.filter(c => c._id !== id));
    } catch (err) {
      toast.error('Failed to remove listing');
    }
  };

  const handleTerminateUser = async (id) => {
    if (!window.confirm('CRITICAL ACTION: Terminate this user account? All their listings and data will be permanently deleted.')) return;
    try {
      await api.delete(`/users/${id}`);
      toast.success('User account and all data terminated');
      setUsers(users.filter(u => u._id !== id));
      // Also remove their listings from the local state
      setListings(listings.filter(c => c.userId?._id !== id));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to terminate account');
    }
  };

  const stats = [
    { label: 'Total Listings', value: listings.length, icon: <Car size={24} />, color: 'text-primary' },
    { label: 'Platform Users', value: users.length, icon: <Users size={24} />, color: 'text-emerald-500' },
    { label: 'Market Value', value: `₹${listings.reduce((acc, curr) => acc + curr.price, 0).toLocaleString('en-IN')}`, icon: <TrendingUp size={24} />, color: 'text-blue-500' }
  ];

  const filteredListings = listings.filter(c => 
    c.brand.toLowerCase().includes(search.toLowerCase()) || 
    c.model.toLowerCase().includes(search.toLowerCase()) ||
    c.userId?.name?.toLowerCase().includes(search.toLowerCase())
  );

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  if (authLoading || loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <RefreshCw className="animate-spin text-primary" size={40} />
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-emerald-500/10 text-emerald-500 p-2 rounded-lg">
               <ShieldCheck size={20} />
            </div>
            <span className="text-emerald-500 font-bold uppercase tracking-widest text-xs">Admin Command Center</span>
          </div>
          <h1 className="text-4xl font-black">Platform <span className="text-primary">Management</span></h1>
        </div>
        
        <div className="flex bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
           <button 
             onClick={() => setActiveTab('listings')}
             className={`px-6 py-2.5 rounded-xl font-bold transition-all ${activeTab === 'listings' ? 'bg-primary text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
           >
             Listings
           </button>
           <button 
             onClick={() => setActiveTab('users')}
             className={`px-6 py-2.5 rounded-xl font-bold transition-all ${activeTab === 'users' ? 'bg-emerald-500 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
           >
             Users
           </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {stats.map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-8 rounded-[35px] border-slate-800 relative overflow-hidden group"
          >
            <div className={`absolute -right-4 -bottom-4 opacity-10 group-hover:scale-150 transition-transform duration-700 ${stat.color}`}>
               {stat.icon}
            </div>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-white/5 ${stat.color}`}>
              {stat.icon}
            </div>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mb-1">{stat.label}</p>
            <h3 className="text-3xl font-black">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* Search & Actions Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
         <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
            <input 
              type="text" 
              placeholder={`Search ${activeTab}...`}
              className="w-full bg-slate-900/50 border border-slate-700 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
         </div>
         <button 
           onClick={fetchAdminData}
           className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2"
         >
           <RefreshCw size={20} /> Refresh
         </button>
      </div>

      {/* Main Content Table Area */}
      <div className="glass-card rounded-[40px] overflow-hidden border-slate-800 shadow-2xl">
         <div className="overflow-x-auto">
            <table className="w-full">
               <thead className="bg-slate-900/80 text-slate-500 text-left border-b border-slate-800">
                  {activeTab === 'listings' ? (
                    <tr>
                      <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px]">Vehicle</th>
                      <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px]">Seller</th>
                      <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px]">Price</th>
                      <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px]">Status</th>
                      <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px]">Management</th>
                    </tr>
                  ) : (
                    <tr>
                      <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px]">User Profile</th>
                      <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px]">Email Address</th>
                      <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px]">Role</th>
                      <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px]">Joined</th>
                      <th className="px-8 py-5 font-bold uppercase tracking-widest text-[10px]">Actions</th>
                    </tr>
                  )}
               </thead>
               <tbody className="divide-y divide-slate-800/50">
                  <AnimatePresence mode="popLayout">
                     {activeTab === 'listings' ? (
                       filteredListings.map((car) => (
                         <motion.tr 
                           key={car._id}
                           layout
                           initial={{ opacity: 0 }}
                           animate={{ opacity: 1 }}
                           exit={{ opacity: 0, x: -20 }}
                           className="hover:bg-slate-800/30 transition-colors group"
                         >
                            <td className="px-8 py-6">
                               <div className="flex items-center gap-4">
                                  <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-900">
                                     <img src={car.imageUrls?.[0]} className="w-full h-full object-cover" alt="" />
                                  </div>
                                  <div>
                                     <p className="font-bold text-white group-hover:text-primary transition-colors">{car.brand} {car.model}</p>
                                     <p className="text-slate-500 text-xs font-medium uppercase tracking-tighter">{car.year} • {car.fuelType}</p>
                                  </div>
                               </div>
                            </td>
                            <td className="px-8 py-6 text-slate-400 font-medium">
                               {car.userId?.name || 'Anonymous'}
                            </td>
                            <td className="px-8 py-6 font-black text-white">
                               ₹{car.price.toLocaleString('en-IN')}
                            </td>
                            <td className="px-8 py-6">
                               {car.isSold ? 
                                 <span className="px-3 py-1 bg-red-500/10 text-red-500 border border-red-500/20 rounded-lg text-[10px] font-bold uppercase">Sold</span> :
                                 <span className="px-3 py-1 bg-green-500/10 text-green-500 border border-green-500/20 rounded-lg text-[10px] font-bold uppercase">Active</span>
                               }
                            </td>
                            <td className="px-8 py-6">
                               <div className="flex gap-2">
                                  <Link to={`/cars/${car._id}`} className="p-2.5 bg-slate-800 hover:bg-primary text-white rounded-xl transition-all">
                                     <ExternalLink size={18} />
                                  </Link>
                                  <Link to={`/cars/${car._id}/edit`} className="p-2.5 bg-slate-800 hover:bg-amber-500 text-white rounded-xl transition-all">
                                     <Edit3 size={18} />
                                  </Link>
                                  <button 
                                    onClick={() => handleDeleteListing(car._id)}
                                    className="p-2.5 bg-slate-800 hover:bg-red-500 text-white rounded-xl transition-all"
                                  >
                                     <Trash2 size={18} />
                                  </button>
                               </div>
                            </td>
                         </motion.tr>
                       ))
                     ) : (
                       filteredUsers.map((u) => (
                         <motion.tr 
                           key={u._id}
                           layout
                           initial={{ opacity: 0 }}
                           animate={{ opacity: 1 }}
                           exit={{ opacity: 0, x: -20 }}
                           className="hover:bg-slate-800/30 transition-colors group"
                         >
                            <td className="px-8 py-6">
                               <div className="flex items-center gap-4">
                                  <div className="w-12 h-12 bg-emerald-500/10 text-emerald-500 rounded-2xl flex items-center justify-center font-black text-xl">
                                     {u.name[0]}
                                  </div>
                                  <p className="font-bold text-white uppercase tracking-tight">{u.name}</p>
                               </div>
                            </td>
                            <td className="px-8 py-6 text-slate-400 font-medium">{u.email}</td>
                            <td className="px-8 py-6 uppercase">
                               <span className={`px-3 py-1 rounded-lg text-[10px] font-bold ${u.role === 'admin' ? 'bg-primary/20 text-primary' : 'bg-slate-800 text-slate-500'}`}>
                                  {u.role}
                               </span>
                            </td>
                            <td className="px-8 py-6 text-slate-500 text-sm">
                               {new Date(u.createdAt).toLocaleDateString()}
                            </td>
                            <td className="px-8 py-6">
                               <button 
                                 onClick={() => handleTerminateUser(u._id)}
                                 disabled={u.role === 'admin'}
                                 className="p-3 bg-slate-900 hover:bg-red-600 text-red-500 hover:text-white rounded-xl transition-all flex items-center justify-center gap-2 font-bold text-xs disabled:opacity-30 disabled:hover:bg-slate-900"
                               >
                                  <UserMinus size={18} />
                                  <span className="hidden lg:inline">Terminate</span>
                               </button>
                            </td>
                         </motion.tr>
                       ))
                     )}
                  </AnimatePresence>
               </tbody>
            </table>
         </div>
         {(activeTab === 'listings' ? filteredListings.length : filteredUsers.length) === 0 && (
           <div className="py-20 text-center flex flex-col items-center justify-center">
              <ShieldAlert size={60} className="text-slate-700 mb-4" />
              <p className="text-slate-500 text-lg">No records matched your search criteria.</p>
           </div>
         )}
      </div>
    </div>
  );
};

export default AdminDashboard;
