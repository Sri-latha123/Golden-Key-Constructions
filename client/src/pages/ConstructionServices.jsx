import React from 'react';
import { 
  Building2, 
  HardHat, 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  Truck, 
  Compass, 
  Layers, 
  Hammer,
  ArrowRight
} from 'lucide-react';
import ConstructionEstimator from '../components/ConstructionEstimator';

export default function ConstructionServices({ onOpenQuoteModal, onClaimCalculatorQuote }) {
  const machinery = [
    { title: 'Computerized Concrete Batching Plants', desc: 'Automatic mix proportioning ensuring M25, M30 & M40 grade structural concrete.' },
    { title: 'Fleet of Transit Mixers & Boom Pumps', desc: 'Continuous pours for high-rise slabs, bridge piers, and hospital basement rafts.' },
    { title: 'Heavy Earthmovers & Vibratory Rollers', desc: 'Excavators, motor graders, and 12-ton vibratory rollers for road sub-base compaction.' },
    { title: 'Total Station & DGPS Survey Suite', desc: 'Millimeter-accurate electronic spatial surveying and topographic alignment.' },
  ];

  const civilCapabilities = [
    {
      title: 'Government Civil Works & PWD Tenders',
      desc: 'Executing Class-A public contracts including collectorate campuses, judicial complexes, government schools, and district administrative blocks under strict schedule benchmarks.',
      badge: 'PWD & CPWD Class-A'
    },
    {
      title: 'Healthcare & Hospital Infrastructure',
      desc: 'Constructing multi-specialty government and private hospital buildings with dedicated medical gas pipeline conduit foundations, seismic resistance, and HVAC provisions.',
      badge: 'Healthcare EPC'
    },
    {
      title: 'Highways, Bridges & Municipal Flyovers',
      desc: 'Prestressed concrete (PSC) girders, reinforced earth (RE) walls, stormwater drainage corridors, and bituminous multi-lane arterial road surfaces.',
      badge: 'Heavy Infrastructure'
    },
    {
      title: 'Industrial Sheds & PEB Warehouses',
      desc: 'Turnkey pre-engineered steel buildings (PEB), high-load concrete gantry foundations, heavy machinery flooring, and integrated rooftop solar canopy structures.',
      badge: 'Industrial Turnkey'
    }
  ];

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Banner */}
      <div className="bg-slate-950 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 text-center max-w-3xl">
          <div className="inline-flex items-center gap-1.5 bg-blue-500/20 text-blue-300 border border-blue-500/40 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <HardHat className="w-3.5 h-3.5" />
            Class-A Registered Civil Engineering Firm
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight heading-font">
            Civil Construction & Heavy Infrastructure
          </h1>
          <p className="text-slate-300 text-sm sm:text-base mt-4 leading-relaxed">
            Delivering landmark government civil projects, multi-storey commercial towers, institutional campuses, and municipal roadways with uncompromised engineering precision and quality.
          </p>
          <div className="pt-6 flex justify-center gap-4">
            <button
              onClick={onOpenQuoteModal}
              className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-6 py-3 rounded-xl shadow-lg transition-all text-sm"
            >
              Request Construction Proposal
            </button>
          </div>
        </div>
      </div>

      {/* Capabilities Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
            Core Competencies
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 heading-font mt-2">
            Civil Engineering & Construction Divisions
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Engineered to rigorous IS (Indian Standards) codes and international civil engineering guidelines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {civilCapabilities.map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-extrabold bg-slate-900 text-white px-3 py-1 rounded-full">
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 heading-font mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="font-semibold text-blue-600 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Full In-house Supervision
                </span>
                <span>ISO 9001:2015 Assured</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modern Machinery & Concrete Fleet */}
      <section className="bg-slate-900 text-white py-16 rounded-3xl max-w-7xl mx-auto px-6 sm:px-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-950/80 px-3 py-1 rounded-full border border-blue-800">
            Owned Fleet & Equipment
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold heading-font mt-3">
            In-House Heavy Construction Equipment
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Eliminating subcontractor delays by maintaining our own heavy plant and machinery.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {machinery.map((m, idx) => (
            <div key={idx} className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 space-y-2">
              <Truck className="w-8 h-8 text-amber-400 mb-2" />
              <h4 className="font-bold text-sm text-white">{m.title}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Embedded Live Construction Cost Estimator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
            Interactive Cost Breakdown Tool
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 heading-font mt-2">
            Calculate Civil Construction Budget
          </h2>
        </div>
        <ConstructionEstimator onClaimQuote={onClaimCalculatorQuote} />
      </section>
    </div>
  );
}
