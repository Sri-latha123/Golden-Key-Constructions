import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Sun, 
  Building2, 
  Phone, 
  Mail, 
  MapPin, 
  Award, 
  CheckCircle, 
  Clock,
  ArrowUpRight
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1: About & Key Credentials */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-11 rounded-lg overflow-hidden border border-slate-800 bg-slate-900 p-0.5">
                <img 
                  src="/goldenkey-logo.jpg" 
                  alt="Golden Key Constructions" 
                  className="h-full w-auto object-contain rounded"
                />
              </div>
              <div>
                <span className="font-extrabold text-xl text-white tracking-tight heading-font">
                  GOLDEN KEY
                </span>
                <p className="text-[10px] text-amber-400 uppercase tracking-widest font-semibold">
                  Constructions & Solar Energy
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed">
              Leading Engineering, Procurement, and Construction (EPC) firm. Specialized in Class-A Government Civil Tenders, Commercial Infrastructure, and Turnkey Solar Rooftop & Megawatt Power Plants.
            </p>

            <div className="pt-2 flex flex-wrap gap-2 text-xs">
              <span className="inline-flex items-center gap-1 bg-slate-900 border border-slate-800 text-amber-400 px-2.5 py-1 rounded">
                <ShieldCheck className="w-3.5 h-3.5" /> Class-A PWD
              </span>
              <span className="inline-flex items-center gap-1 bg-slate-900 border border-slate-800 text-amber-400 px-2.5 py-1 rounded">
                <Sun className="w-3.5 h-3.5" /> MNRE Empanelled
              </span>
              <span className="inline-flex items-center gap-1 bg-slate-900 border border-slate-800 text-amber-400 px-2.5 py-1 rounded">
                <Award className="w-3.5 h-3.5" /> ISO 9001:2015
              </span>
            </div>
          </div>

          {/* Col 2: Solar Services */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 flex items-center gap-2">
              <Sun className="w-4 h-4 text-amber-400" />
              <span>Solar Energy Division</span>
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/solar" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-600" />
                  PM Surya Ghar Rooftop Solar (Up to ₹78k Subsidy)
                </Link>
              </li>
              <li>
                <Link to="/solar" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-600" />
                  Commercial & Industrial (C&I) Solar Plants
                </Link>
              </li>
              <li>
                <Link to="/solar" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-600" />
                  PM-KUSUM Solar Agricultural Pumps
                </Link>
              </li>
              <li>
                <Link to="/solar" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-600" />
                  On-Grid Net Metering & CEIG Approvals
                </Link>
              </li>
              <li>
                <Link to="/calculators" className="hover:text-amber-400 transition-colors flex items-center gap-1.5 text-amber-400/90 font-medium">
                  <ArrowUpRight className="w-3.5 h-3.5 text-amber-400" />
                  Interactive Solar ROI & Savings Estimator
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Civil Construction & Govt Tenders */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-blue-400" />
              <span>Civil & Govt Works</span>
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/govt-projects" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-600" />
                  Public Works Dept (PWD) Tenders
                </Link>
              </li>
              <li>
                <Link to="/construction" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-600" />
                  Bridges, Flyovers & Municipal Roads
                </Link>
              </li>
              <li>
                <Link to="/construction" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-600" />
                  Hospital Complexes & Govt Buildings
                </Link>
              </li>
              <li>
                <Link to="/construction" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-600" />
                  Commercial Towers & Industrial PEB Sheds
                </Link>
              </li>
              <li>
                <Link to="/calculators" className="hover:text-blue-400 transition-colors flex items-center gap-1.5 text-blue-400/90 font-medium">
                  <ArrowUpRight className="w-3.5 h-3.5 text-blue-400" />
                  Civil Construction Cost Breakdown Tool
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Office */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">
              Registered Office
            </h4>
            <div className="flex items-start gap-3 text-sm">
              <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <span>
                GoldenKey Complex, Infra Highway Corridor, District Collectorate Road, Sector 8
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-amber-500 shrink-0" />
              <a href="tel:+919876543210" className="hover:text-white">
                +91 98765 43210 / 080-28564000
              </a>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-amber-500 shrink-0" />
              <a href="mailto:info@goldenkeyconstructions.com" className="hover:text-white">
                tenders@goldenkeyconstructions.com
              </a>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-500 pt-1">
              <Clock className="w-4 h-4 text-slate-500 shrink-0" />
              <span>Mon - Sat: 9:00 AM - 7:00 PM</span>
            </div>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            &copy; {new Date().getFullYear()} GOLDENKEY CONSTRUCTIONS & RENEWABLE ENERGY. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <span>Entrepreneurial Engineering Mini-Project</span>
            <span>•</span>
            <Link to="/admin/login" className="hover:text-amber-400 text-slate-400">
              Admin CRM Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
