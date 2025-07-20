import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ContentProvider } from './context/ContentContext';
import HomePage from './components/HomePage';
import BookingPage from './components/BookingPage';
import AdminPanel from './components/AdminPanel';
import LoginPage from './components/LoginPage';
import Header from './components/Header';
import Footer from './components/Footer';
import BackgroundManager from './components/BackgroundManager';
import ColorManager from './components/ColorManager';

function App() {
  return (
    <ContentProvider>
      <BackgroundManager />
      <ColorManager />
      <Router>
        <div className="min-h-screen">
          <Header />
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="container mx-auto px-4 py-8"
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/booking" element={<BookingPage />} />
              <Route path="/admin" element={<AdminPanel />} />
              <Route path="/login" element={<LoginPage />} />
            </Routes>
          </motion.main>
          <Footer />
        </div>
      </Router>
    </ContentProvider>
  );
}

export default App; 