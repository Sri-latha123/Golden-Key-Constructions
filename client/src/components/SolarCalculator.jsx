import React, { useState, useEffect } from 'react';
import { 
  Sun, 
  Zap, 
  PiggyBank, 
  Award, 
  Leaf, 
  HelpCircle, 
  ArrowRight,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';
import { api } from '../services/api';

export default function SolarCalculator({ onClaimQuote }) {
  const [monthlyBill, setMonthlyBill] = useState(3000);
  const [consumerType, setConsumerType] = useState('Residential');
  const [roofArea, setRoofArea] = useState(450);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // Compute live estimate
  const runCalculation = async () => {
    setLoading(true);
    try {
      const res = await api.calculateSolar({
        monthlyBill,
        consumerType,
        availableRoofArea: roofArea
      });
      if (res.success) {
        setResult(res.data);
      }
    } catch (e) {
      // Local fallback calculation if backend temporarily unreachable
      const tariff = consumerType === 'Residential' ? 7.5 : 9.5;
      const units = monthlyBill / tariff;
      const kw = Math.max(1, parseFloat((units / 30 / 4.2).toFixed(1)));
      const baseCost = kw * 60000;
      let subsidy = 0;
      if (consumerType === 'Residential') {
        subsidy = kw <= 1 ? 30000 : kw <= 2 ? 60000 : 78000;
      }
      const net = Math.max(0, baseCost - subsidy);
      const monthlySave = Math.round(kw * 125 * tariff);
      const annualSave = monthlySave * 12;
      const payback = parseFloat((net / annualSave).toFixed(1));
      setResult({
        recommendedKW: kw,
        requiredRoofArea: Math.round(kw * 85),
        isRoofSufficient: roofArea >= Math.round(kw * 85),
        totalCost: Math.round(baseCost),
        subsidy,
        netInvestment: Math.round(net),
        monthlySavings: monthlySave,
        annualSavings: annualSave,
        paybackYears: payback,
        lifetimeSavings25Years: Math.round((annualSave * 25) - net),
        co2OffsetPerYear: parseFloat((kw * 1.25).toFixed(1)),
        panelsEstimated: Math.ceil((kw * 1000) / 540)
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runCalculation();
  }, [monthlyBill, consumerType, roofArea]);

  const handleClaim = () => {
    if (onClaimQuote && result) {
      onClaimQuote({
        division: 'Solar Energy',
        projectType: `${consumerType} Rooftop Solar (${result.recommendedKW} kWp)`,
        roofAreaOrPlotSize: `${roofArea} sq.ft Terrace`,
        estimatedBudget: `₹ ${result.netInvestment.toLocaleString('en-IN')}`,
        message: `Calculated via Solar Estimator: Bill ₹${monthlyBill}/mo, Recommended: ${result.recommendedKW} kWp, Est. Subsidy: ₹${result.subsidy.toLocaleString('en-IN')}. Looking for site feasibility survey.`
      });
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden">
      {/* Top Header Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-black/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
              <Sun className="w-3.5 h-3.5 fill-current text-yellow-300" />
              PM Surya Ghar Muft Bijli Yojana Calculator
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight heading-font">
              Solar Rooftop Capacity & Subsidy Estimator
            </h2>
            <p className="text-amber-100 text-xs sm:text-sm mt-1 max-w-xl">
              Calculate your required solar power system size in kW, government cash subsidy eligibility (up to ₹78,000), and return on investment.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-2xl text-center shrink-0">
            <span className="block text-2xl font-black text-yellow-300">₹78,000</span>
            <span className="text-[11px] font-semibold text-slate-100 uppercase tracking-wider">
              Max Central Subsidy
            </span>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Inputs (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Consumer Type */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              1. Property / Connection Category
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['Residential', 'Commercial', 'Industrial'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setConsumerType(type)}
                  className={`py-2 px-2 text-xs font-bold rounded-xl border transition-all ${
                    consumerType === type
                      ? 'bg-amber-500 border-amber-600 text-white shadow-md'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
            {consumerType === 'Residential' && (
              <p className="text-[11px] text-emerald-600 font-semibold mt-1.5 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Eligible for direct DBT Subsidy to your bank account!
              </p>
            )}
          </div>

          {/* Monthly Electricity Bill Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                2. Average Monthly Power Bill
              </label>
              <span className="text-base font-extrabold text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-lg border border-amber-200">
                ₹ {Number(monthlyBill).toLocaleString('en-IN')}
              </span>
            </div>
            <input
              type="range"
              min="800"
              max="35000"
              step="200"
              value={monthlyBill}
              onChange={(e) => setMonthlyBill(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>₹800/mo</span>
              <span>₹15,000/mo</span>
              <span>₹35,000+/mo</span>
            </div>
          </div>

          {/* Roof Area Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                3. Available Shadow-free Roof Area
              </label>
              <span className="text-base font-extrabold text-slate-800 bg-slate-100 px-2.5 py-0.5 rounded-lg border border-slate-200">
                {roofArea} sq.ft
              </span>
            </div>
            <input
              type="range"
              min="100"
              max="2500"
              step="50"
              value={roofArea}
              onChange={(e) => setRoofArea(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
            <div className="flex justify-between text-[11px] text-slate-400 mt-1">
              <span>100 sq.ft</span>
              <span>1,200 sq.ft</span>
              <span>2,500+ sq.ft</span>
            </div>
          </div>

          {/* Note on Discom */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-600 space-y-1">
            <span className="font-bold text-slate-800 block">GoldenKey End-to-End Handling:</span>
            <p>We handle Electricity Board (Discom) net-metering sanctions, bi-directional meter installation, and the PM Surya Ghar online subsidy portal paperwork.</p>
          </div>
        </div>

        {/* Right Output Dashboard (7 Cols) */}
        <div className="lg:col-span-7 bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xl">
          {result ? (
            <div className="space-y-6">
              {/* Top highlight row */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="bg-slate-800/90 border border-slate-700 p-3.5 rounded-xl">
                  <span className="text-[11px] text-slate-400 font-semibold block uppercase">
                    System Capacity
                  </span>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-2xl font-black text-amber-400">
                      {result.recommendedKW}
                    </span>
                    <span className="text-xs text-slate-300 font-bold">kWp</span>
                  </div>
                  <span className="text-[10px] text-slate-400 mt-0.5 block">
                    ~{result.panelsEstimated} Mono PERC Panels
                  </span>
                </div>

                <div className="bg-slate-800/90 border border-slate-700 p-3.5 rounded-xl">
                  <span className="text-[11px] text-slate-400 font-semibold block uppercase">
                    Govt Subsidy (DBT)
                  </span>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-2xl font-black text-emerald-400">
                      ₹ {result.subsidy.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <span className="text-[10px] text-emerald-400/90 mt-0.5 block font-medium">
                    Direct Central Subsidy
                  </span>
                </div>

                <div className="col-span-2 sm:col-span-1 bg-slate-800/90 border border-slate-700 p-3.5 rounded-xl">
                  <span className="text-[11px] text-slate-400 font-semibold block uppercase">
                    Payback Period
                  </span>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-2xl font-black text-yellow-300">
                      {result.paybackYears}
                    </span>
                    <span className="text-xs text-slate-300 font-bold">Years</span>
                  </div>
                  <span className="text-[10px] text-slate-400 mt-0.5 block">
                    25-Year Warrantied ROI
                  </span>
                </div>
              </div>

              {/* Financial Breakdown Table */}
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/60 space-y-2.5 text-xs sm:text-sm">
                <div className="flex justify-between items-center text-slate-300">
                  <span>Gross System Cost (EPC Turnkey):</span>
                  <span className="font-semibold text-white">₹ {result.totalCost.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between items-center text-emerald-400 font-semibold">
                  <span>Less: PM Surya Ghar Central Subsidy:</span>
                  <span>- ₹ {result.subsidy.toLocaleString('en-IN')}</span>
                </div>
                <div className="pt-2 border-t border-slate-700 flex justify-between items-center text-white font-extrabold text-base">
                  <span className="text-amber-400">Net Investment Needed:</span>
                  <span className="text-amber-400">₹ {result.netInvestment.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Savings & Environment Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/50">
                  <span className="text-slate-400 text-[10px] uppercase font-semibold block">Monthly Power Bill Savings</span>
                  <span className="text-lg font-bold text-white">₹ {result.monthlySavings.toLocaleString('en-IN')} / mo</span>
                </div>
                <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/50">
                  <span className="text-slate-400 text-[10px] uppercase font-semibold block">Annual Electricity Savings</span>
                  <span className="text-lg font-bold text-emerald-400">₹ {result.annualSavings.toLocaleString('en-IN')} / yr</span>
                </div>
                <div className="col-span-2 sm:col-span-1 bg-slate-800/60 p-3 rounded-xl border border-slate-700/50">
                  <span className="text-slate-400 text-[10px] uppercase font-semibold block flex items-center gap-1">
                    <Leaf className="w-3 h-3 text-emerald-400" /> CO₂ Clean Offset
                  </span>
                  <span className="text-lg font-bold text-emerald-300">{result.co2OffsetPerYear} Tons / yr</span>
                </div>
              </div>

              {/* Roof Area Feasibility Check */}
              <div className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                result.isRoofSufficient
                  ? 'bg-emerald-950/40 border border-emerald-800 text-emerald-300'
                  : 'bg-amber-950/40 border border-amber-800 text-amber-300'
              }`}>
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>
                  {result.isRoofSufficient
                    ? `Roof Area Check Passed: Your ${roofArea} sq.ft terrace is sufficient for the ${result.requiredRoofArea} sq.ft required.`
                    : `Space Alert: System needs ~${result.requiredRoofArea} sq.ft. Consider high-efficiency Mono PERC panels or raised superstructure.`}
                </span>
              </div>

              {/* CTA Button */}
              <button
                onClick={handleClaim}
                className="w-full bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white font-extrabold py-3.5 px-6 rounded-xl shadow-lg shadow-amber-500/30 flex items-center justify-center gap-2 text-sm sm:text-base group transition-all"
              >
                <span>Claim ₹{result.subsidy.toLocaleString('en-IN')} Subsidy & Book Free Site Survey</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>
            </div>
          ) : (
            <div className="text-center py-16 text-slate-400">
              Calculating solar parameters...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
