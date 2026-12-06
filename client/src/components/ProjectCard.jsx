import React from 'react';
import { 
  Building2, 
  Sun, 
  MapPin, 
  Calendar, 
  Tag, 
  CheckCircle2, 
  Clock, 
  TrendingUp,
  FileCheck
} from 'lucide-react';

export default function ProjectCard({ project }) {
  const isSolar = project.category === 'solar';
  const isGovt = project.category === 'govt';

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-amber-400/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
      {/* Card Image */}
      <div className="relative h-56 overflow-hidden bg-slate-900">
        <img
          src={project.image || 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1000&q=80'}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />

        {/* Category & Status Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {isSolar ? (
            <span className="bg-amber-500/95 backdrop-blur-sm text-slate-950 text-xs font-extrabold px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
              <Sun className="w-3.5 h-3.5 fill-current" /> Solar EPC
            </span>
          ) : isGovt ? (
            <span className="bg-blue-600/95 backdrop-blur-sm text-white text-xs font-extrabold px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
              <FileCheck className="w-3.5 h-3.5" /> Govt Tender
            </span>
          ) : (
            <span className="bg-emerald-600/95 backdrop-blur-sm text-white text-xs font-extrabold px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
              <Building2 className="w-3.5 h-3.5" /> Civil Infra
            </span>
          )}

          <span className="bg-slate-900/80 backdrop-blur-sm text-slate-200 text-xs font-medium px-2.5 py-1 rounded-full">
            {project.clientType || 'Commercial'}
          </span>
        </div>

        <div className="absolute top-3 right-3">
          {project.status === 'Completed' ? (
            <span className="bg-emerald-500/90 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
              <CheckCircle2 className="w-3.5 h-3.5" /> Completed
            </span>
          ) : (
            <span className="bg-amber-500/90 text-slate-950 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
              <Clock className="w-3.5 h-3.5" /> Ongoing
            </span>
          )}
        </div>

        {/* Bottom image overlay specs */}
        <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end text-white">
          <div>
            <p className="text-[11px] text-amber-300 font-bold uppercase tracking-wider">
              {project.capacityOrArea}
            </p>
            <p className="text-xs text-slate-200 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-amber-400" /> {project.location}
            </p>
          </div>
          {project.budget && (
            <span className="text-xs font-extrabold bg-slate-900/90 border border-slate-700 px-2 py-0.5 rounded text-amber-300">
              {project.budget}
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {project.department && (
            <p className="text-xs font-semibold text-slate-500 mb-1 flex items-center gap-1 truncate" title={project.department}>
              <Tag className="w-3 h-3 text-amber-500 shrink-0" />
              <span>{project.department}</span>
            </p>
          )}

          <h3 className="font-bold text-slate-900 text-base group-hover:text-amber-600 transition-colors line-clamp-2 mb-2">
            {project.title}
          </h3>

          <p className="text-slate-600 text-xs leading-relaxed line-clamp-3 mb-4">
            {project.description}
          </p>
        </div>

        {/* Dynamic Metric Highlights */}
        <div className="pt-3 border-t border-slate-100 mt-auto">
          {project.tenderNumber && (
            <div className="mb-2 text-[11px] font-mono text-slate-600 bg-slate-100 px-2 py-1 rounded flex justify-between items-center">
              <span className="text-slate-500 font-sans font-medium">Tender No:</span>
              <span className="font-bold text-slate-800">{project.tenderNumber}</span>
            </div>
          )}

          {project.metrics && Object.keys(project.metrics).length > 0 && (
            <div className="grid grid-cols-2 gap-2 text-xs">
              {Object.entries(project.metrics).map(([key, val]) => (
                <div key={key} className="bg-slate-50 p-2 rounded border border-slate-100">
                  <span className="text-[10px] text-slate-500 uppercase block font-semibold">
                    {key.replace(/([A-Z])/g, ' $1')}
                  </span>
                  <span className="font-bold text-slate-800">{val}</span>
                </div>
              ))}
            </div>
          )}

          {project.completionDate && (
            <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3 text-slate-400" />
                Target Date: {project.completionDate}
              </span>
              <span className="font-medium text-amber-600">GoldenKey Verified</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
