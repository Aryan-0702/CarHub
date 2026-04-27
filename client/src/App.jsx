import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence } from 'framer-motion';

// Layout & Context
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { AuthProvider } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import { WishlistProvider } from './context/WishlistContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CarDetails from './pages/CarDetails';
import AddEditCar from './pages/AddEditCar';
import Dashboard from './pages/Dashboard';
import Wishlist from './pages/Wishlist';
import BuyingGuide from './pages/BuyingGuide';
import SafetyTips from './pages/SafetyTips';
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy';
import AdminDashboard from './pages/AdminDashboard';
import Chat from './pages/Chat';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <SocketProvider>
          <WishlistProvider>
            <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-primary/30 selection:text-primary">
            <Navbar />
            <ScrollToTop />
            
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/cars/:id" element={<CarDetails />} />
              <Route path="/buying-guide" element={<BuyingGuide />} />
              <Route path="/safety-tips" element={<SafetyTips />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
              
              {/* Protected Routes */}
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
              <Route path="/cars/add" element={<ProtectedRoute><AddEditCar /></ProtectedRoute>} />
              <Route path="/cars/:id/edit" element={<ProtectedRoute><AddEditCar /></ProtectedRoute>} />
              <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
              
              {/* Default Redirect */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>

            <Toaster 
              position="bottom-right" 
              toastOptions={{
                style: {
                  background: '#1e293b',
                  color: '#f8fafc',
                  border: '1px solid #334155',
                  padding: '16px',
                  borderRadius: '16px',
                },
              }} 
            />
            <Footer />
            </div>
          </WishlistProvider>
        </SocketProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
