import React from 'react';
import { 
  Sun, 
  Zap, 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  ArrowRight, 
  Layers, 
  FileCheck, 
  Settings, 
  TrendingDown, 
  Banknote,
  Leaf
} from 'lucide-react';
import SolarCalculator from '../components/SolarCalculator';

export default function SolarServices({ onOpenQuoteModal, onClaimCalculatorQuote }) {
  const subsidySlabs = [
    { capacity: '1 kWp', generation: '~125 units/mo', cost: '₹60,000 - 65,000', subsidy: '₹ 30,000', net: '₹ 30,000 - 35,000' },
    { capacity: '2 kWp', generation: '~250 units/mo', cost: '₹1,20,000 - 1,30,000', subsidy: '₹ 60,000', net: '₹ 60,000 - 70,000' },
    { capacity: '3 kWp & Above', generation: '~375+ units/mo', cost: '₹1,80,000 - 1,95,000', subsidy: '₹ 78,000 (Max)', net: '₹ 1,02,000 - 1,17,000' },
  ];

  const steps = [
    { step: '01', title: 'Site Inspection & Shadow Modeling', desc: 'Our solar engineers perform roof structural checks, drone survey, and 3D shadow analysis to guarantee maximum sun exposure.' },
    { step: '02', title: 'DISCOM Net-Metering Feasibility', desc: 'We handle all documentation and liaising with the state electricity board for sanctioned load enhancements and net-meter approvals.' },
    { step: '03', title: 'Tier-1 Hardware Procurement', desc: 'We supply high-efficiency Mono PERC / TOPCon bifacial panels, IP65 string inverters, and hot-dip galvanized mounting structures.' },
    { step: '04', title: 'Turnkey Installation & Earthing', desc: 'Completed with chemical lightning arresters, surge protection devices (SPD), AC/DC distribution boxes, and safety signages.' },
    { step: '05', title: 'Grid Sync & Direct DBT Subsidy', desc: 'Discom tests the bi-directional net meter, synchronizes to the grid, and government subsidy is credited directly to your bank account.' },
  ];

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Banner */}
      <div className="bg-slate-950 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 text-center max-w-3xl">
          <div className="inline-flex items-center gap-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Sun className="w-3.5 h-3.5 fill-current" />
            MNRE Approved Solar Channel Partner
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight heading-font">
            Turnkey Solar Energy EPC Solutions
          </h1>
          <p className="text-slate-300 text-sm sm:text-base mt-4 leading-relaxed">
            Transition your home, factory, hospital, or government facility to reliable rooftop solar. Eliminate up to 90% of electricity bills with direct DBT government subsidies and 25-year performance warranties.
          </p>
          <div className="pt-6 flex justify-center gap-4">
            <button
              onClick={onOpenQuoteModal}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold px-6 py-3 rounded-xl shadow-lg transition-all text-sm"
            >
              Book Free Solar Survey
            </button>
          </div>
        </div>
      </div>

      {/* Subsidy Highlights Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            Government Scheme
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 heading-font mt-2">
            PM Surya Ghar Muft Bijli Yojana Subsidy Slabs
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Official central government financial assistance under the National Portal for Rooftop Solar.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-900 text-slate-200 uppercase text-[11px] tracking-wider font-bold">
                <tr>
                  <th className="py-4 px-6">System Size (kWp)</th>
                  <th className="py-4 px-6">Est. Monthly Generation</th>
                  <th className="py-4 px-6">Benchmark EPC Cost</th>
                  <th className="py-4 px-6 text-emerald-400">Govt DBT Subsidy</th>
                  <th className="py-4 px-6 text-amber-400">Net Customer Investment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {subsidySlabs.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-6 font-extrabold text-slate-900 flex items-center gap-2">
                      <Sun className="w-4 h-4 text-amber-500" />
                      {row.capacity}
                    </td>
                    <td className="py-4 px-6">{row.generation}</td>
                    <td className="py-4 px-6">{row.cost}</td>
                    <td className="py-4 px-6 font-bold text-emerald-600 bg-emerald-50/50">
                      {row.subsidy}
                    </td>
                    <td className="py-4 px-6 font-black text-amber-600 bg-amber-50/50">
                      {row.net}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 bg-slate-50 border-t border-slate-200 text-xs text-slate-600 flex flex-col sm:flex-row justify-between items-center gap-2">
            <span>* Subsidy is credited directly by the Ministry (MNRE) into the beneficiary's Aadhaar-linked bank account within 30 days of net-meter commissioning.</span>
            <button onClick={onOpenQuoteModal} className="text-amber-600 font-bold hover:underline shrink-0">
              Apply Now with GoldenKey →
            </button>
          </div>
        </div>
      </section>

      {/* Offerings: Residential, C&I, Agricultural */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center font-bold">
              <Sun className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 heading-font">
              Residential Rooftop Solar
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Designed for individual bungalows, row houses, and residential apartments. Generate 100% of your daytime electricity, claim up to ₹78,000 in Central Subsidy, and send excess energy to the grid via net-metering.
            </p>
            <ul className="space-y-2 text-xs text-slate-600 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 1 kWp to 10 kWp on-grid systems
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Bi-directional net-meter synchronization
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 25-Year panel linear output warranty
              </li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 heading-font">
              Commercial & Industrial (C&I)
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Tailored for manufacturing units, colleges, logistics parks, and cold storages. Slash peak power tariffs from ₹10-12/unit to ₹2.5/unit and benefit from 40% accelerated depreciation tax savings.
            </p>
            <ul className="space-y-2 text-xs text-slate-600 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-500" /> 50 kWp to 5 MW industrial EPC
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-500" /> High-voltage HT substation step-up
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-500" /> Cloud SCADA remote performance tracking
              </li>
            </ul>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
              <Leaf className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 heading-font">
              PM-KUSUM Agri Solar Pumps
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Solar submersible and surface water pumping systems for irrigation. Works independent of grid power, providing uninterrupted daytime water for agricultural fields and rural cooperatives.
            </p>
            <ul className="space-y-2 text-xs text-slate-600 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 3 HP, 5 HP, 7.5 HP and 10 HP solar pumps
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Up to 90% combined central/state subsidy
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> MPPT smart solar VFD controllers
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* EPC 5-Step Process */}
      <section className="bg-slate-900 text-white py-16 rounded-3xl max-w-7xl mx-auto px-6 sm:px-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-950/80 px-3 py-1 rounded-full border border-amber-800">
            Flawless Execution
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold heading-font mt-3">
            Our 5-Step Turnkey Solar EPC Workflow
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            From initial roof drone scan to government subsidy credit, GoldenKey handles 100% of the lifecycle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {steps.map((st) => (
            <div key={st.step} className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 flex flex-col justify-between">
              <div>
                <span className="text-3xl font-black text-amber-400 heading-font block mb-2">
                  {st.step}
                </span>
                <h4 className="text-sm font-bold text-white mb-2">{st.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{st.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Embedded Live Calculator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            Interactive Calculator
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 heading-font mt-2">
            Calculate Your Solar ROI in Real-Time
          </h2>
        </div>
        <SolarCalculator onClaimQuote={onClaimCalculatorQuote} />
      </section>
    </div>
  );
}
