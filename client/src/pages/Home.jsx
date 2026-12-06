import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sun, 
  Building2, 
  ShieldCheck, 
  Award, 
  ArrowRight, 
  TrendingUp, 
  Zap, 
  CheckCircle2, 
  Users, 
  FileText,
  PhoneCall,
  Sparkles,
  Layers,
  HardHat
} from 'lucide-react';
import { api } from '../services/api';
import ProjectCard from '../components/ProjectCard';
import SolarCalculator from '../components/SolarCalculator';

export default function Home({ onOpenQuoteModal, onClaimCalculatorQuote }) {
  const [stats, setStats] = useState(null);
  const [projects, setProjects] = useState([]);
  const [projectFilter, setProjectFilter] = useState('all');
  const [loadingProjects, setLoadingProjects] = useState(true);

  useEffect(() => {
    // Load Stats
    api.getStats()
      .then(res => {
        if (res.success) setStats(res.data);
      })
      .catch(err => console.error('Stats error:', err));

    // Load Featured Projects
    api.getProjects({ featured: 'true' })
      .then(res => {
        if (res.success) setProjects(res.data);
      })
      .catch(err => console.error('Projects error:', err))
      .finally(() => setLoadingProjects(false));
  }, []);

  const filteredProjects = projectFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === projectFilter);

  return (
    <div className="space-y-20 pb-20">
      {/* 1. HERO SECTION */}
      <section className="relative bg-slate-950 text-white overflow-hidden pt-12 pb-24 sm:pb-32">
        {/* Subtle background tech grid and lighting */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            {/* Accreditation Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500/20 to-blue-500/20 border border-amber-500/40 px-4 py-1.5 rounded-full text-xs font-bold text-amber-300">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Government Class-A Civil Contractor & MNRE Empanelled Solar EPC</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight heading-font leading-tight">
              Engineering Infrastructure. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-yellow-400">
                Powering with Clean Solar.
              </span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-lg max-w-2xl mx-auto font-normal leading-relaxed">
              <strong>GOLDENKEY CONSTRUCTIONS & SOLAR ENERGY</strong> is a premier dual-sector EPC enterprise delivering turnkey government civil infrastructure, commercial complexes, and subsidy-backed rooftop solar installations.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={onOpenQuoteModal}
                className="w-full sm:w-auto bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white font-extrabold px-8 py-3.5 rounded-xl shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2 text-sm sm:text-base group transition-all"
              >
                <span>Request Project Consultation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>

              <Link
                to="/calculators"
                className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-amber-400/60 text-slate-200 hover:text-white font-bold px-7 py-3.5 rounded-xl text-sm sm:text-base transition-all flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Solar Subsidy & Cost Estimator</span>
              </Link>
            </div>
          </div>

          {/* DUAL DIVISION CARDS OVERVIEW */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16 sm:mt-20">
            {/* Division 1: Solar */}
            <div className="bg-gradient-to-br from-slate-900/90 to-amber-950/40 border border-amber-500/30 rounded-3xl p-8 hover:border-amber-400 transition-all shadow-xl group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                  <Sun className="w-8 h-8 fill-current" />
                </div>
                <span className="bg-amber-400/20 text-amber-300 text-xs font-bold px-3 py-1 rounded-full border border-amber-400/30">
                  PM Surya Ghar Partner
                </span>
              </div>

              <h2 className="text-2xl font-bold text-white mb-2 heading-font group-hover:text-amber-400 transition-colors">
                Solar Energy Solutions
              </h2>

              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                Turnkey EPC solar solutions from residential rooftop systems to multi-megawatt industrial solar parks and PM-KUSUM agricultural solar pumps. Enjoy up to ₹78,000 direct DBT government subsidies and 80% power bill reduction.
              </p>

              <div className="space-y-2 mb-6 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Residential Rooftop Solar (Up to ₹78,000 Govt Subsidy)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Commercial & Industrial (C&I) 100 kW - 5 MW Plants</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Grid-Tied Net Metering & Electricity Board Sanctions</span>
                </div>
              </div>

              <Link
                to="/solar"
                className="inline-flex items-center gap-2 text-amber-400 font-bold text-sm hover:text-amber-300 group-hover:translate-x-1 transition-all"
              >
                <span>Explore Solar Solutions</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Division 2: Civil Construction & Govt Tenders */}
            <div className="bg-gradient-to-br from-slate-900/90 to-blue-950/40 border border-blue-500/30 rounded-3xl p-8 hover:border-blue-400 transition-all shadow-xl group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                  <Building2 className="w-8 h-8" />
                </div>
                <span className="bg-blue-400/20 text-blue-300 text-xs font-bold px-3 py-1 rounded-full border border-blue-400/30">
                  Govt Class-A PWD
                </span>
              </div>

              <h2 className="text-2xl font-bold text-white mb-2 heading-font group-hover:text-blue-400 transition-colors">
                Civil Construction & Govt Tenders
              </h2>

              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                Executing heavy civil infrastructure projects, PWD government public tenders, highway bridges, municipal flyovers, multi-specialty hospitals, and private commercial towers with zero compromise on structural integrity.
              </p>

              <div className="space-y-2 mb-6 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Public Works Department (PWD) Civil Tenders</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Institutional Buildings, Hospitals & Flyovers</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Commercial Towers & Pre-Engineered Buildings (PEB)</span>
                </div>
              </div>

              <Link
                to="/construction"
                className="inline-flex items-center gap-2 text-blue-400 font-bold text-sm hover:text-blue-300 group-hover:translate-x-1 transition-all"
              >
                <span>Explore Civil Works & Tenders</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS RIBBON */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-24 relative z-10">
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div className="space-y-1 border-r border-slate-100 last:border-none">
            <span className="text-2xl sm:text-4xl font-black text-amber-500 heading-font block">
              {stats?.totalSolarKW || '3,850+ kWp'}
            </span>
            <span className="text-xs sm:text-sm font-semibold text-slate-600">
              Solar Installed Capacity
            </span>
            <p className="text-[11px] text-slate-400">Rooftop & Ground-Mounted</p>
          </div>

          <div className="space-y-1 border-r border-slate-100 last:border-none">
            <span className="text-2xl sm:text-4xl font-black text-blue-600 heading-font block">
              {stats?.govtTendersExecuted || '28+'}
            </span>
            <span className="text-xs sm:text-sm font-semibold text-slate-600">
              Govt Tenders Completed
            </span>
            <p className="text-[11px] text-slate-400">PWD & Municipal Contracts</p>
          </div>

          <div className="space-y-1 border-r border-slate-100 last:border-none">
            <span className="text-2xl sm:text-4xl font-black text-slate-900 heading-font block">
              {stats?.civilSqFtBuilt || '6,80,000+'}
            </span>
            <span className="text-xs sm:text-sm font-semibold text-slate-600">
              Sq.Ft Built-Up Area
            </span>
            <p className="text-[11px] text-slate-400">Institutional & Commercial</p>
          </div>

          <div className="space-y-1">
            <span className="text-2xl sm:text-4xl font-black text-emerald-500 heading-font block">
              {stats?.carbonOffsetTons || '4,600+'}
            </span>
            <span className="text-xs sm:text-sm font-semibold text-slate-600">
              Tons CO₂ Offset
            </span>
            <p className="text-[11px] text-slate-400">Environmental Impact</p>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE SOLAR ESTIMATOR SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            Instant Online Calculation
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 heading-font mt-2">
            Calculate Your Solar Subsidy & Savings
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            See how much you can save under the Central Government's PM Surya Ghar Muft Bijli Yojana.
          </p>
        </div>

        <SolarCalculator onClaimQuote={onClaimCalculatorQuote} />
      </section>

      {/* 4. FEATURED PROJECTS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Track Record & Proven Execution
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 heading-font mt-2">
              Featured Government & EPC Projects
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Inspection-approved solar plants and civil structures built across the region.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'solar', label: 'Solar EPC' },
              { id: 'govt', label: 'Govt Tenders' },
              { id: 'construction', label: 'Civil Infra' },
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setProjectFilter(f.id)}
                className={`text-xs font-bold px-4 py-2 rounded-xl border transition-all ${
                  projectFilter === f.id
                    ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {loadingProjects ? (
          <div className="text-center py-16 text-slate-400">Loading projects portfolio...</div>
        ) : filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map(proj => (
              <ProjectCard key={proj.id || proj._id} project={proj} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-slate-500 bg-white rounded-3xl border border-slate-200">
            No projects found in this category.
          </div>
        )}

        <div className="text-center mt-10">
          <Link
            to="/govt-projects"
            className="inline-flex items-center gap-2 font-bold text-sm text-blue-600 hover:text-blue-800 bg-blue-50 px-5 py-2.5 rounded-xl border border-blue-200 hover:bg-blue-100 transition-all"
          >
            <span>View All Completed & Ongoing Government Tenders</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 5. WHY CHOOSE GOLDENKEY / ENTREPRENEURIAL ADVANTAGE */}
      <section className="bg-slate-900 text-white py-16 rounded-3xl max-w-7xl mx-auto px-6 sm:px-12 my-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-950/80 px-3 py-1 rounded-full border border-amber-800">
            Institutional Trust & Quality
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold heading-font mt-3">
            Why GoldenKey Constructions & Solar?
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Combining licensed civil engineering precision with Tier-1 renewable energy technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Class-A PWD Contractor</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Officially registered with the Public Works Department (PWD) and municipal corporations, authorized to execute major public infrastructure, hospital, and bridge contracts.
            </p>
          </div>

          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <Sun className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">MNRE Empanelled EPC Partner</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Approved channel partner under the Ministry of New & Renewable Energy (MNRE). We ensure fast DBT government subsidy crediting and hassle-free net-metering synchronization.
            </p>
          </div>

          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700/80 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">ISO 9001:2015 Certified Quality</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Rigorous non-destructive testing (NDT), seismic-safe structural engineering, Tier-1 Mono PERC solar panels, and 25-year manufacturer warranties backed by full O&M support.
            </p>
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-white rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold heading-font">
              Ready to Build or Transition to Solar?
            </h3>
            <p className="text-amber-100 text-xs sm:text-sm max-w-xl">
              Schedule a free site survey with our civil structural engineers or solar technical experts today.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href="tel:+919876543210"
              className="bg-slate-950 hover:bg-slate-900 text-white font-bold px-6 py-3 rounded-xl flex items-center justify-center gap-2 text-sm transition-all"
            >
              <PhoneCall className="w-4 h-4 text-amber-400" />
              <span>Call +91 98765 43210</span>
            </a>

            <button
              onClick={onOpenQuoteModal}
              className="bg-white hover:bg-slate-100 text-slate-900 font-extrabold px-6 py-3 rounded-xl flex items-center justify-center gap-2 text-sm shadow-md transition-all"
            >
              <span>Get Free Quotation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
