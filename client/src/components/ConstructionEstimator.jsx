import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Layers, 
  Clock, 
  CheckCircle, 
  Hammer, 
  ArrowRight,
  TrendingUp,
  HardHat
} from 'lucide-react';
import { api } from '../services/api';

export default function ConstructionEstimator({ onClaimQuote }) {
  const [plotArea, setPlotArea] = useState(1500);
  const [floors, setFloors] = useState(2);
  const [qualityGrade, setQualityGrade] = useState('Premium');
  const [projectType, setProjectType] = useState('Residential');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const runCalculation = async () => {
    setLoading(true);
    try {
      const res = await api.calculateConstruction({
        plotArea,
        floors,
        qualityGrade,
        projectType
      });
      if (res.success) {
        setResult(res.data);
      }
    } catch (e) {
      // Local fallback calculation
      const builtUp = Math.round(plotArea * floors * 0.85);
      let rate = qualityGrade === 'Standard' ? 1650 : qualityGrade === 'Premium' ? 2150 : 2850;
      if (projectType === 'Commercial') rate += 300;
      if (projectType === 'Industrial Shed') rate = Math.round(rate * 0.75);
      const total = builtUp * rate;

      setResult({
        plotArea,
        floors,
        builtUpArea: builtUp,
        qualityGrade,
        projectType,
        ratePerSqFt: rate,
        totalEstimate: total,
        estimatedMonths: Math.max(4, Math.ceil(floors * 3.5 + 2)),
        breakdown: {
          steel: Math.round(total * 0.24),
          cement: Math.round(total * 0.16),
          sandAndAggregates: Math.round(total * 0.12),
          brickworkAndFinishing: Math.round(total * 0.18),
          laborAndSupervision: Math.round(total * 0.20),
          mepAndFittings: Math.round(total * 0.10)
        }
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runCalculation();
  }, [plotArea, floors, qualityGrade, projectType]);

  const handleClaim = () => {
    if (onClaimQuote && result) {
      onClaimQuote({
        division: 'Civil Construction',
        projectType: `${result.projectType} Construction (${result.floors} Floors, ${result.qualityGrade} Grade)`,
        roofAreaOrPlotSize: `${result.plotArea} sq.ft Plot (${result.builtUpArea} sq.ft Built-up)`,
        estimatedBudget: `₹ ${result.totalEstimate.toLocaleString('en-IN')}`,
        message: `Calculated via Civil Estimator: ${result.builtUpArea} sq.ft built-up area @ ₹${result.ratePerSqFt}/sq.ft. Requesting detailed Bill of Quantities (BOQ) and structural drawing review.`
      });
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden">
      {/* Top Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-blue-500/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 text-blue-300">
              <HardHat className="w-3.5 h-3.5" />
              Class-A Civil Contractor Engineering Suite
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight heading-font">
              Civil Construction & Infrastructure Cost Estimator
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-xl">
              Get an instant, reliable budgetary estimation for residential buildings, commercial complexes, and industrial civil construction with itemized material breakdowns.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-2xl text-center shrink-0">
            <span className="block text-2xl font-black text-amber-400">Class-A PWD</span>
            <span className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">
              Licensed Contractor
            </span>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Inputs (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Project Type */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              1. Project Category
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['Residential', 'Commercial', 'Industrial Shed'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setProjectType(type)}
                  className={`py-2 px-2 text-xs font-bold rounded-xl border transition-all ${
                    projectType === type
                      ? 'bg-blue-600 border-blue-700 text-white shadow-md'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Quality Grade */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              2. Construction Quality Grade
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { name: 'Standard', desc: '₹1,650/sq.ft' },
                { name: 'Premium', desc: '₹2,150/sq.ft' },
                { name: 'Luxury', desc: '₹2,850/sq.ft' }
              ].map((g) => (
                <button
                  key={g.name}
                  type="button"
                  onClick={() => setQualityGrade(g.name)}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    qualityGrade === g.name
                      ? 'bg-amber-50 border-amber-500 text-amber-950 ring-2 ring-amber-400/20'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="block font-bold text-xs">{g.name}</span>
                  <span className="text-[10px] text-slate-500">{g.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Plot Area Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                3. Plot Area (Square Feet)
              </label>
              <span className="text-base font-extrabold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-lg border border-blue-200">
                {plotArea} sq.ft
              </span>
            </div>
            <input
              type="range"
              min="600"
              max="15000"
              step="100"
              value={plotArea}
              onChange={(e) => setPlotArea(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>600 sq.ft</span>
              <span>7,500 sq.ft</span>
              <span>15,000+ sq.ft</span>
            </div>
          </div>

          {/* Number of Floors */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              4. Number of Floors
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setFloors(num)}
                  className={`py-2 rounded-xl border text-xs font-bold transition-all ${
                    floors === num
                      ? 'bg-slate-900 border-slate-950 text-white shadow-md'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {num === 1 ? 'Ground' : `G + ${num - 1}`}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Output Dashboard (7 Cols) */}
        <div className="lg:col-span-7 bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xl">
          {result ? (
            <div className="space-y-6">
              {/* Top Summary Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="bg-slate-800/90 border border-slate-700 p-3.5 rounded-xl">
                  <span className="text-[11px] text-slate-400 font-semibold block uppercase">
                    Total Built-up Area
                  </span>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-2xl font-black text-blue-400">
                      {result.builtUpArea.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-slate-300 font-bold">sq.ft</span>
                  </div>
                  <span className="text-[10px] text-slate-400 mt-0.5 block">
                    {result.floors} Construction Floors
                  </span>
                </div>

                <div className="bg-slate-800/90 border border-slate-700 p-3.5 rounded-xl">
                  <span className="text-[11px] text-slate-400 font-semibold block uppercase">
                    Rate per Sq.Ft
                  </span>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-2xl font-black text-amber-400">
                      ₹ {result.ratePerSqFt}
                    </span>
                  </div>
                  <span className="text-[10px] text-amber-400/90 mt-0.5 block font-medium">
                    {result.qualityGrade} Material Grade
                  </span>
                </div>

                <div className="col-span-2 sm:col-span-1 bg-slate-800/90 border border-slate-700 p-3.5 rounded-xl">
                  <span className="text-[11px] text-slate-400 font-semibold block uppercase">
                    Estimated Timeline
                  </span>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-2xl font-black text-emerald-400">
                      {result.estimatedMonths}
                    </span>
                    <span className="text-xs text-slate-300 font-bold">Months</span>
                  </div>
                  <span className="text-[10px] text-slate-400 mt-0.5 block">
                    Foundation to Handover
                  </span>
                </div>
              </div>

              {/* Grand Total Highlight */}
              <div className="bg-gradient-to-r from-blue-900/60 to-slate-800 p-4 rounded-xl border border-blue-700/50 flex justify-between items-center">
                <div>
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                    Total Projected Cost
                  </span>
                  <span className="text-2xl sm:text-3xl font-black text-white">
                    ₹ {result.totalEstimate.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="text-right">
                  <span className="bg-amber-500 text-slate-950 font-extrabold text-xs px-2.5 py-1 rounded-full uppercase">
                    Turnkey Handover
                  </span>
                </div>
              </div>

              {/* Material & Workmanship Breakdown */}
              <div>
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Hammer className="w-3.5 h-3.5 text-amber-400" />
                  <span>Itemized Material & Labor Breakdown</span>
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/50">
                    <span className="text-slate-400 text-[10px] uppercase font-semibold block">Steel & TMT Rebar (24%)</span>
                    <span className="font-bold text-white">₹ {result.breakdown.steel.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/50">
                    <span className="text-slate-400 text-[10px] uppercase font-semibold block">Cement & Mortar (16%)</span>
                    <span className="font-bold text-white">₹ {result.breakdown.cement.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/50">
                    <span className="text-slate-400 text-[10px] uppercase font-semibold block">Sand & Aggregates (12%)</span>
                    <span className="font-bold text-white">₹ {result.breakdown.sandAndAggregates.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/50">
                    <span className="text-slate-400 text-[10px] uppercase font-semibold block">Finishing & Tiles (18%)</span>
                    <span className="font-bold text-white">₹ {result.breakdown.brickworkAndFinishing.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/50">
                    <span className="text-slate-400 text-[10px] uppercase font-semibold block">Labor & Supervision (20%)</span>
                    <span className="font-bold text-white">₹ {result.breakdown.laborAndSupervision.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/50">
                    <span className="text-slate-400 text-[10px] uppercase font-semibold block">MEP & Plumbing (10%)</span>
                    <span className="font-bold text-white">₹ {result.breakdown.mepAndFittings.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <button
                onClick={handleClaim}
                className="w-full bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 hover:from-blue-700 hover:to-indigo-900 text-white font-extrabold py-3.5 px-6 rounded-xl shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 text-sm sm:text-base group transition-all"
              >
                <span>Request Detailed BOQ & Architectural Blueprint Consultation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>
            </div>
          ) : (
            <div className="text-center py-16 text-slate-400">
              Calculating construction parameters...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
