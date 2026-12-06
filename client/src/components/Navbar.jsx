import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Sun, 
  Building2, 
  Calculator, 
  PhoneCall, 
  ShieldCheck, 
  Menu, 
  X, 
  Lock,
  ArrowRight,
  FileText
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ onOpenQuoteModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, logout } = useAuth();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Solar Division', path: '/solar' },
    { name: 'Civil Construction', path: '/construction' },
    { name: 'Govt Tenders', path: '/govt-projects' },
    { name: 'ROI Calculators', path: '/calculators' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm transition-all">
      {/* Top Notification Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-1.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-amber-400 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              Govt Class-A Civil Contractor & MNRE Empanelled Solar EPC
            </span>
            <span className="hidden md:inline text-slate-500">|</span>
            <span className="hidden md:inline text-slate-400">
              PM Surya Ghar Muft Bijli Yojana Registered Channel Partner
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a href="tel:+919876543210" className="hover:text-amber-400 transition-colors flex items-center gap-1">
              <PhoneCall className="w-3 h-3 text-amber-400" />
              <span>+91 98765 43210</span>
            </a>
            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Link to="/admin" className="text-amber-400 hover:underline font-semibold flex items-center gap-1">
                  Admin CRM
                </Link>
                <button onClick={logout} className="text-slate-400 hover:text-white text-xs">
                  (Logout)
                </button>
              </div>
            ) : (
              <Link to="/admin/login" className="hover:text-amber-400 flex items-center gap-1 text-slate-400">
                <Lock className="w-3 h-3" />
                <span>Admin</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="h-12 rounded-xl overflow-hidden shadow-sm border border-slate-200/80 group-hover:shadow-md transition-all bg-slate-900 flex items-center justify-center p-0.5">
            <img 
              src="/goldenkey-logo.jpg" 
              alt="Golden Key Constructions Logo" 
              className="h-11 w-auto object-contain rounded-lg"
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 heading-font">
                GOLDEN KEY
              </span>
              <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                EPC & Solar
              </span>
            </div>
            <p className="text-[10px] font-medium text-slate-500 uppercase tracking-widest">
              Constructions & Renewable Energy
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                isActive(link.path)
                  ? 'text-amber-600 bg-amber-50/80 font-bold'
                  : 'text-slate-700 hover:text-amber-600 hover:bg-slate-50'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden sm:flex items-center gap-3">
          <Link
            to="/calculators"
            className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-amber-600 px-3 py-2 rounded-lg border border-slate-200 hover:border-amber-400 transition-colors"
          >
            <Calculator className="w-4 h-4 text-amber-500" />
            <span>Solar & Cost Estimator</span>
          </Link>

          <button
            onClick={onOpenQuoteModal}
            className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-sm px-5 py-2.5 rounded-lg shadow-md shadow-amber-500/25 hover:shadow-lg transition-all flex items-center gap-2 group"
          >
            <span>Request Quote</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top duration-200">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded-lg text-base font-semibold ${
                isActive(link.path)
                  ? 'text-amber-600 bg-amber-50 font-bold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuoteModal();
              }}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-2.5 rounded-lg text-center flex items-center justify-center gap-2"
            >
              <span>Get Free Quotation & Site Survey</span>
            </button>
            <div className="flex justify-between items-center px-2 pt-2 text-xs text-slate-500">
              <span>Govt Class-A PWD Contractor</span>
              {isAuthenticated ? (
                <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="text-amber-600 font-bold">
                  Open CRM
                </Link>
              ) : (
                <Link to="/admin/login" onClick={() => setMobileMenuOpen(false)} className="text-slate-600 hover:underline">
                  Admin Login
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
