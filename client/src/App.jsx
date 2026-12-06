import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import InquiryModal from './components/InquiryModal';
import AiChatWidget from './components/AiChatWidget';

// Pages
import Home from './pages/Home';
import SolarServices from './pages/SolarServices';
import ConstructionServices from './pages/ConstructionServices';
import GovtProjects from './pages/GovtProjects';
import CalculatorPage from './pages/CalculatorPage';
import ContactPage from './pages/ContactPage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [modalInitialData, setModalInitialData] = useState({});
  const location = useLocation();

  // Trigger modal with prefilled data (e.g., from Solar or Construction calculators)
  const handleClaimCalculatorQuote = (calcData) => {
    setModalInitialData(calcData);
    setQuoteModalOpen(true);
  };

  const handleOpenGeneralQuote = () => {
    setModalInitialData({});
    setQuoteModalOpen(true);
  };

  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      <Navbar onOpenQuoteModal={handleOpenGeneralQuote} />

      <main className="flex-grow">
        <Routes>
          <Route 
            path="/" 
            element={
              <Home 
                onOpenQuoteModal={handleOpenGeneralQuote} 
                onClaimCalculatorQuote={handleClaimCalculatorQuote} 
              />
            } 
          />
          <Route 
            path="/solar" 
            element={
              <SolarServices 
                onOpenQuoteModal={handleOpenGeneralQuote} 
                onClaimCalculatorQuote={handleClaimCalculatorQuote} 
              />
            } 
          />
          <Route 
            path="/construction" 
            element={
              <ConstructionServices 
                onOpenQuoteModal={handleOpenGeneralQuote} 
                onClaimCalculatorQuote={handleClaimCalculatorQuote} 
              />
            } 
          />
          <Route 
            path="/govt-projects" 
            element={<GovtProjects onOpenQuoteModal={handleOpenGeneralQuote} />} 
          />
          <Route 
            path="/calculators" 
            element={<CalculatorPage onClaimQuote={handleClaimCalculatorQuote} />} 
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Home onOpenQuoteModal={handleOpenGeneralQuote} onClaimCalculatorQuote={handleClaimCalculatorQuote} />} />
        </Routes>
      </main>

      {!isAdminRoute && <Footer />}

      <InquiryModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        initialData={modalInitialData}
      />

      <AiChatWidget onOpenQuoteModal={handleOpenGeneralQuote} />
    </div>
  );
}
