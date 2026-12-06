import React, { useState } from 'react';
import { Sun, Building2, Calculator, ShieldCheck, Zap } from 'lucide-react';
import SolarCalculator from '../components/SolarCalculator';
import ConstructionEstimator from '../components/ConstructionEstimator';

export default function CalculatorPage({ onClaimQuote }) {
  const [activeTab, setActiveTab] = useState('solar');

  return (
    <div className="space-y-12 pb-20">
      {/* Banner */}
      <div className="bg-slate-950 text-white py-14 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5" />
            Engineering & Financial Estimator Suite
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight heading-font">
            Interactive Project Cost & ROI Calculators
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto">
            Get instant budgetary estimations, government subsidy figures, and material breakdowns for your Solar Rooftop installation or Civil Construction project.
          </p>

          {/* Tab Selector */}
          <div className="inline-flex p-1.5 bg-slate-900 border border-slate-800 rounded-2xl gap-2 mt-4">
            <button
              onClick={() => setActiveTab('solar')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
                activeTab === 'solar'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sun className="w-4 h-4 fill-current" />
              <span>Solar Subsidy & ROI Calculator</span>
            </button>

            <button
              onClick={() => setActiveTab('construction')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
                activeTab === 'construction'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Civil Construction Cost Estimator</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {activeTab === 'solar' ? (
          <div className="space-y-6">
            <SolarCalculator onClaimQuote={onClaimQuote} />
          </div>
        ) : (
          <div className="space-y-6">
            <ConstructionEstimator onClaimQuote={onClaimQuote} />
          </div>
        )}
      </div>
    </div>
  );
}
