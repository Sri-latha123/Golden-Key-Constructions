import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  ShieldCheck, 
  Award, 
  FileCheck, 
  CheckCircle2, 
  Search, 
  Layers, 
  Download,
  PhoneCall,
  Clock
} from 'lucide-react';
import { api } from '../services/api';
import ProjectCard from '../components/ProjectCard';

export default function GovtProjects({ onOpenQuoteModal }) {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch all projects (we can display govt tenders & govt solar plants)
    api.getProjects()
      .then(res => {
        if (res.success) {
          const govtRelated = res.data.filter(p => p.category === 'govt' || p.clientType === 'Government');
          setProjects(govtRelated);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const filtered = projects.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      (p.department && p.department.toLowerCase().includes(search.toLowerCase())) ||
      (p.tenderNumber && p.tenderNumber.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || p.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Banner */}
      <div className="bg-slate-950 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 text-center max-w-3xl">
          <div className="inline-flex items-center gap-1.5 bg-blue-500/20 text-blue-300 border border-blue-500/40 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            Class-A Registered Government Contractor
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight heading-font">
            Government Civil Tenders & Public Infrastructure
          </h1>
          <p className="text-slate-300 text-sm sm:text-base mt-4 leading-relaxed">
            Transparent execution of public sector works: District administrative complexes, government hospitals, arterial road bridges, and grid-scale solar plants for state energy agencies.
          </p>

          <div className="pt-6 flex flex-wrap justify-center gap-3 text-xs">
            <span className="bg-slate-900 border border-slate-700 px-3 py-1.5 rounded-lg text-slate-300">
              PWD Class-A Reg: #PWD/CR-2018/8892
            </span>
            <span className="bg-slate-900 border border-slate-700 px-3 py-1.5 rounded-lg text-slate-300">
              MNRE Channel Partner ID: #MNRE-EPC-4412
            </span>
            <span className="bg-slate-900 border border-slate-700 px-3 py-1.5 rounded-lg text-slate-300">
              GSTIN: 29AAAFG8829C1Z9
            </span>
          </div>
        </div>
      </div>

      {/* Compliance & Certifications Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <span className="text-2xl font-black text-slate-900 heading-font block">100%</span>
            <span className="text-xs text-slate-500 font-semibold">Tender Compliance Track Record</span>
          </div>
          <div>
            <span className="text-2xl font-black text-blue-600 heading-font block">Zero</span>
            <span className="text-xs text-slate-500 font-semibold">Liquidated Damages (LD) History</span>
          </div>
          <div>
            <span className="text-2xl font-black text-emerald-600 heading-font block">ISO 9001</span>
            <span className="text-xs text-slate-500 font-semibold">Quality & Safety Certified</span>
          </div>
          <div>
            <span className="text-2xl font-black text-amber-500 heading-font block">EPF & ESI</span>
            <span className="text-xs text-slate-500 font-semibold">Statutory Labor Compliant</span>
          </div>
        </div>
      </section>

      {/* Projects Search & Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 heading-font">
              Public Works & Tenders Executed
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Browse work orders, tender numbers, and completion records.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search tender no, department..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            {/* Status Tabs */}
            <div className="flex gap-2">
              {['all', 'Completed', 'Ongoing'].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`text-xs font-bold px-3 py-2 rounded-xl border transition-all ${
                    statusFilter === st
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {st === 'all' ? 'All Status' : st}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-16 text-slate-400">Loading government contracts...</div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(proj => (
              <ProjectCard key={proj.id || proj._id} project={proj} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-slate-500 bg-white rounded-3xl border border-slate-200">
            No tender records matched your search query.
          </div>
        )}
      </section>

      {/* Tender / Pre-Bid Consultation CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-950 px-3 py-1 rounded-full border border-amber-800">
              Procurement & Technical Submissions
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold heading-font">
              Are you a Government Department or Procurement Officer?
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl">
              We participate in GeM (Government e-Marketplace), state e-procurement portals, and central CPWD / NHAI / MNRE tenders. Request our technical capability statement and Class-A credentials.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              onClick={onOpenQuoteModal}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold px-6 py-3 rounded-xl flex items-center justify-center gap-2 text-sm shadow-md transition-all"
            >
              <FileCheck className="w-4 h-4" />
              <span>Submit Tender Inquiry / RFP</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
