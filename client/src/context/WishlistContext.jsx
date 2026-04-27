import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      fetchWishlist();
    } else {
      setWishlist([]);
    }
  }, [isAuthenticated]);

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/wishlist');
      // Extract car IDs. Each item from backend is { userId, carId }
      setWishlist(data.wishlist.map(item => item.carId._id || item.carId));
    } catch (err) {
      console.error('Failed to fetch wishlist', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleWishlist = async (carId) => {
    if (!isAuthenticated) {
      toast.error('Please login to add to wishlist');
      return;
    }

    const isInWishlist = wishlist.includes(carId);

    try {
      if (isInWishlist) {
        await api.delete(`/wishlist/${carId}`);
        setWishlist(prev => prev.filter(id => id !== carId));
        toast.success('Removed from wishlist');
      } else {
        await api.post('/wishlist', { carId });
        setWishlist(prev => [...prev, carId]);
        toast.success('Added to wishlist');
      }
    } catch (err) {
      toast.error('Failed to update wishlist');
    }
  };

  const value = {
    wishlist,
    loading,
    toggleWishlist
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
