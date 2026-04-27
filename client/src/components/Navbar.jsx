import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Car, Heart, LayoutDashboard, LogOut, PlusCircle, Search, User, ShieldCheck, MessageSquare } from 'lucide-react';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 glass-card mx-4 my-4 rounded-2xl px-6 py-4 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2 group">
        <div className="bg-primary p-2 rounded-xl group-hover:rotate-12 transition-transform">
          <Car className="text-white" size={24} />
        </div>
        <span className="text-2xl font-bold tracking-tight">Car<span className="text-primary">Hub</span></span>
      </Link>

      <div className="hidden md:flex items-center gap-8">
        <Link to="/" className="font-medium hover:text-primary transition-colors">Browse</Link>
        {isAuthenticated && (
          <>
            <Link to="/wishlist" className="font-medium hover:text-primary transition-colors flex items-center gap-1">
              <Heart size={18} /> Wishlist
            </Link>
            <Link to="/chat" className="font-medium hover:text-primary transition-colors flex items-center gap-1">
              <MessageSquare size={18} /> Messages
            </Link>
            <Link to="/dashboard" className="font-medium hover:text-primary transition-colors flex items-center gap-1">
              <LayoutDashboard size={18} /> Dashboard
            </Link>
            {user?.role === 'admin' && (
              <Link to="/admin" className="font-medium text-emerald-500 hover:text-emerald-400 transition-colors flex items-center gap-1">
                <ShieldCheck size={18} /> Admin Panel
              </Link>
            )}
          </>
        )}
      </div>

      <div className="flex items-center gap-4">
        {isAuthenticated ? (
          <div className="flex items-center gap-4">
            <Link 
              to="/cars/add" 
              className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
            >
              <PlusCircle size={18} /> 
              <span className="hidden sm:inline">Sell Car</span>
            </Link>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-700">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-semibold">{user.name}</p>
                <p className="text-xs text-slate-400">Member</p>
              </div>
              <button 
                onClick={handleLogout}
                className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-red-400"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link to="/login" className="px-4 py-2 hover:text-primary font-medium transition-colors">Login</Link>
            <Link 
              to="/register" 
              className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-xl font-semibold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/20"
            >
              Join
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
