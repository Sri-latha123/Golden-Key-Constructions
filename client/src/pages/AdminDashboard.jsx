import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Building2, 
  Sun, 
  ShieldCheck, 
  Plus, 
  Trash2, 
  ExternalLink, 
  CheckCircle2, 
  Clock, 
  Filter, 
  RefreshCw, 
  Database,
  Phone,
  Mail,
  MapPin,
  Tag,
  AlertTriangle,
  LogOut,
  X,
  Bot
} from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function AdminDashboard() {
  const { token, user, logout } = useAuth();

  const [activeTab, setActiveTab] = useState('inquiries');
  const [inquiries, setInquiries] = useState([]);
  const [projects, setProjects] = useState([]);
  const [stats, setStats] = useState(null);
  const [dbStatus, setDbStatus] = useState(null);
  const [ragStatus, setRagStatus] = useState(null);
  const [reindexingRag, setReindexingRag] = useState(false);
  const [loading, setLoading] = useState(true);

  // Inquiry Filter
  const [divisionFilter, setDivisionFilter] = useState('all');

  // Add Project Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newProject, setNewProject] = useState({
    title: '',
    category: 'solar',
    clientType: 'Government',
    department: '',
    tenderNumber: '',
    location: '',
    capacityOrArea: '',
    budget: '',
    completionDate: '',
    status: 'Ongoing',
    image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1000&q=80',
    description: '',
    featured: true
  });
  const [submittingProject, setSubmittingProject] = useState(false);

  // Status options for pipeline
  const statusOptions = [
    'New',
    'Inspection Scheduled',
    'Feasibility Review',
    'Quotation Sent',
    'Contract Won',
    'Closed'
  ];

  const loadData = async () => {
    setLoading(true);
    try {
      const [inqRes, projRes, statsRes, healthRes, ragRes] = await Promise.all([
        api.getInquiries(token),
        api.getProjects(),
        api.getStats(),
        api.getHealth().catch(() => ({})),
        api.getAiStatus().catch(() => ({}))
      ]);

      if (inqRes.success) setInquiries(inqRes.data);
      if (projRes.success) setProjects(projRes.data);
      if (statsRes.success) {
        setStats(statsRes.data);
        if (statsRes.database) setDbStatus(statsRes.database);
      }
      if (healthRes.database) setDbStatus(healthRes.database);
      if (ragRes.success) setRagStatus(ragRes.data);
    } catch (err) {
      console.error('Failed to load admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [token]);

  // Handle Inquiry Status Update
  const handleStatusChange = async (inquiryId, newStatus) => {
    try {
      const res = await api.updateInquiryStatus(inquiryId, newStatus, token);
      if (res.success) {
        setInquiries(prev => prev.map(item => 
          (item.id === inquiryId || item._id === inquiryId) ? { ...item, status: newStatus } : item
        ));
      }
    } catch (err) {
      alert('Error updating status: ' + err.message);
    }
  };

  // Handle Inquiry Delete
  const handleDeleteInquiry = async (inquiryId) => {
    if (!window.confirm('Are you sure you want to remove this inquiry?')) return;
    try {
      const res = await api.deleteInquiry(inquiryId, token);
      if (res.success) {
        setInquiries(prev => prev.filter(item => item.id !== inquiryId && item._id !== inquiryId));
      }
    } catch (err) {
      alert('Error deleting inquiry: ' + err.message);
    }
  };

  // Handle Project Delete
  const handleDeleteProject = async (projectId) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      const res = await api.deleteProject(projectId, token);
      if (res.success) {
        setProjects(prev => prev.filter(p => p.id !== projectId && p._id !== projectId));
      }
    } catch (err) {
      alert('Error deleting project: ' + err.message);
    }
  };

  // Handle Add Project Submit
  const handleCreateProject = async (e) => {
    e.preventDefault();
    setSubmittingProject(true);
    try {
      const res = await api.createProject(newProject, token);
      if (res.success) {
        setProjects(prev => [res.data, ...prev]);
        setIsAddModalOpen(false);
        setNewProject({
          title: '',
          category: 'solar',
          clientType: 'Government',
          department: '',
          tenderNumber: '',
          location: '',
          capacityOrArea: '',
          budget: '',
          completionDate: '',
          status: 'Ongoing',
          image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1000&q=80',
          description: '',
          featured: true
        });
      }
    } catch (err) {
      alert('Error creating project: ' + err.message);
    } finally {
      setSubmittingProject(false);
    }
  };

  const filteredInquiries = inquiries.filter(inq => {
    if (divisionFilter === 'all') return true;
    return inq.division === divisionFilter;
  });

  return (
    <div className="space-y-8 pb-20">
      {/* Top Header */}
      <div className="bg-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-amber-500 text-slate-950 font-black text-xs px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                Management CRM
              </span>
              {dbStatus && (
                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                  dbStatus.connected
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                }`}>
                  <Database className="w-3 h-3" />
                  {dbStatus.mode}
                </span>
              )}
              {ragStatus && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40">
                  <Bot className="w-3 h-3" />
                  RAG: {ragStatus.indexedChunks} Chunks
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold heading-font mt-2">
              GoldenKey Enterprise Operations Dashboard
            </h1>
            <p className="text-xs text-slate-400">
              Logged in as: <strong className="text-white">{user?.name || 'Administrator'}</strong> ({user?.email})
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={async () => {
                setReindexingRag(true);
                try {
                  const res = await api.reindexRag(token);
                  if (res.success) setRagStatus(res.data);
                } catch (err) {
                  alert('RAG Reindex failed: ' + err.message);
                } finally {
                  setReindexingRag(false);
                }
              }}
              disabled={reindexingRag}
              className="bg-blue-950/60 hover:bg-blue-900 text-blue-200 border border-blue-800/80 px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors disabled:opacity-50"
            >
              <Bot className={`w-3.5 h-3.5 ${reindexingRag ? 'animate-pulse' : ''}`} />
              <span>{reindexingRag ? 'Indexing...' : 'Sync RAG AI'}</span>
            </button>
            <button
              onClick={loadData}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors border border-slate-700"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              onClick={logout}
              className="bg-red-950/60 hover:bg-red-900 text-red-200 border border-red-800/80 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Metric Cards Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase">Total Inquiries</span>
              <Users className="w-4 h-4 text-amber-500" />
            </div>
            <span className="text-3xl font-extrabold text-slate-900 heading-font">
              {inquiries.length}
            </span>
            <span className="text-[11px] text-amber-600 font-semibold block mt-1">
              {inquiries.filter(i => i.status === 'New').length} Awaiting First Contact
            </span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase">Solar Inquiries</span>
              <Sun className="w-4 h-4 text-yellow-500" />
            </div>
            <span className="text-3xl font-extrabold text-slate-900 heading-font">
              {inquiries.filter(i => i.division === 'Solar Energy').length}
            </span>
            <span className="text-[11px] text-slate-400 block mt-1">
              PM Surya Ghar & C&I Leads
            </span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase">Govt & Civil Tenders</span>
              <ShieldCheck className="w-4 h-4 text-blue-500" />
            </div>
            <span className="text-3xl font-extrabold text-slate-900 heading-font">
              {inquiries.filter(i => i.division !== 'Solar Energy').length}
            </span>
            <span className="text-[11px] text-slate-400 block mt-1">
              PWD, Municipal & Private Civil
            </span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase">Active Portfolio</span>
              <Building2 className="w-4 h-4 text-emerald-500" />
            </div>
            <span className="text-3xl font-extrabold text-slate-900 heading-font">
              {projects.length}
            </span>
            <span className="text-[11px] text-emerald-600 font-semibold block mt-1">
              {projects.filter(p => p.status === 'Ongoing').length} Under Construction
            </span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('inquiries')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'inquiries'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Inquiries & Lead Pipeline ({inquiries.length})
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'projects'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Projects & Tender Catalog ({projects.length})
            </button>
          </div>

          {activeTab === 'projects' && (
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Project / Tender</span>
            </button>
          )}

          {activeTab === 'inquiries' && (
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-400" />
              <select
                value={divisionFilter}
                onChange={(e) => setDivisionFilter(e.target.value)}
                className="text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 bg-white focus:outline-none"
              >
                <option value="all">All Divisions</option>
                <option value="Solar Energy">Solar Energy</option>
                <option value="Civil Construction">Civil Construction</option>
                <option value="Govt Tender Inquiry">Govt Tender Inquiry</option>
              </select>
            </div>
          )}
        </div>

        {/* TAB 1: INQUIRIES & LEAD PIPELINE */}
        {activeTab === 'inquiries' && (
          <div className="space-y-4">
            {filteredInquiries.length > 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900 text-slate-200 uppercase text-[10px] tracking-wider font-bold">
                      <tr>
                        <th className="py-3.5 px-4">Client / Representative</th>
                        <th className="py-3.5 px-4">Division & Project Type</th>
                        <th className="py-3.5 px-4">Contact Info</th>
                        <th className="py-3.5 px-4">Scope & Location</th>
                        <th className="py-3.5 px-4">Pipeline Status</th>
                        <th className="py-3.5 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {filteredInquiries.map((inq) => {
                        const inqId = inq.id || inq._id;
                        return (
                          <tr key={inqId} className="hover:bg-slate-50 transition-colors">
                            <td className="py-4 px-4 font-bold text-slate-900">
                              <span className="block text-sm">{inq.name}</span>
                              <span className="text-[10px] text-slate-400 font-normal">
                                {new Date(inq.createdAt || Date.now()).toLocaleDateString()}
                              </span>
                            </td>

                            <td className="py-4 px-4">
                              <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase mb-1 ${
                                inq.division === 'Solar Energy'
                                  ? 'bg-amber-100 text-amber-800'
                                  : inq.division === 'Govt Tender Inquiry'
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-emerald-100 text-emerald-800'
                              }`}>
                                {inq.division}
                              </span>
                              <p className="text-slate-800 font-semibold">{inq.projectType}</p>
                              {inq.message && (
                                <p className="text-slate-500 text-[11px] italic mt-0.5 max-w-xs truncate" title={inq.message}>
                                  "{inq.message}"
                                </p>
                              )}
                            </td>

                            <td className="py-4 px-4 space-y-1">
                              <a href={`tel:${inq.phone}`} className="flex items-center gap-1 text-slate-900 font-semibold hover:text-amber-600">
                                <Phone className="w-3 h-3 text-amber-500" />
                                {inq.phone}
                              </a>
                              <a href={`mailto:${inq.email}`} className="flex items-center gap-1 text-slate-500 hover:text-slate-800">
                                <Mail className="w-3 h-3 text-slate-400" />
                                {inq.email}
                              </a>
                            </td>

                            <td className="py-4 px-4 space-y-0.5">
                              <p className="font-semibold text-slate-800 flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-slate-400" />
                                {inq.location}
                              </p>
                              <p className="text-[11px] text-slate-500">
                                Size: <strong>{inq.roofAreaOrPlotSize || 'N/A'}</strong>
                              </p>
                              {inq.estimatedBudget && (
                                <p className="text-[11px] text-slate-500">
                                  Budget: <strong className="text-amber-700">{inq.estimatedBudget}</strong>
                                </p>
                              )}
                            </td>

                            <td className="py-4 px-4">
                              <select
                                value={inq.status}
                                onChange={(e) => handleStatusChange(inqId, e.target.value)}
                                className={`text-xs font-bold px-2.5 py-1.5 rounded-lg border focus:outline-none ${
                                  inq.status === 'New'
                                    ? 'bg-blue-50 border-blue-300 text-blue-800'
                                    : inq.status === 'Inspection Scheduled'
                                    ? 'bg-amber-50 border-amber-300 text-amber-800'
                                    : inq.status === 'Contract Won'
                                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                                    : 'bg-slate-50 border-slate-300 text-slate-800'
                                }`}
                              >
                                {statusOptions.map(st => (
                                  <option key={st} value={st}>{st}</option>
                                ))}
                              </select>
                            </td>

                            <td className="py-4 px-4 text-right">
                              <button
                                onClick={() => handleDeleteInquiry(inqId)}
                                className="text-slate-400 hover:text-red-600 p-1.5 hover:bg-red-50 rounded-lg transition-colors"
                                title="Delete Lead"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 text-slate-400">
                No inquiries matching this filter.
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PROJECTS & TENDERS CATALOG */}
        {activeTab === 'projects' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map(proj => {
                const projId = proj.id || proj._id;
                return (
                  <div key={projId} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="relative h-44 bg-slate-900">
                        <img src={proj.image} alt={proj.title} className="w-full h-full object-cover" />
                        <div className="absolute top-2 left-2 flex gap-1.5">
                          <span className="bg-slate-950/80 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                            {proj.category}
                          </span>
                          <span className="bg-amber-500 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                            {proj.clientType}
                          </span>
                        </div>
                        <div className="absolute top-2 right-2">
                          <button
                            onClick={() => handleDeleteProject(projId)}
                            className="bg-red-600 hover:bg-red-700 text-white p-1.5 rounded-full shadow"
                            title="Delete Project"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="p-4 space-y-2">
                        {proj.department && (
                          <span className="text-[11px] font-semibold text-slate-500 block truncate">
                            {proj.department}
                          </span>
                        )}
                        <h4 className="font-bold text-slate-900 text-sm line-clamp-2">
                          {proj.title}
                        </h4>
                        <div className="text-xs text-slate-600 flex justify-between pt-1">
                          <span>{proj.capacityOrArea}</span>
                          <span className="font-bold text-amber-600">{proj.budget}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 pt-2 border-t border-slate-100 flex justify-between items-center text-xs text-slate-500">
                      <span>Status: <strong className={proj.status === 'Completed' ? 'text-emerald-600' : 'text-amber-600'}>{proj.status}</strong></span>
                      <span>{proj.location}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* ADD PROJECT MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 bg-slate-100 p-2 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-extrabold text-slate-900 heading-font mb-4">
              Add New Project / Government Tender
            </h3>

            <form onSubmit={handleCreateProject} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-slate-700 font-bold mb-1">Project Title *</label>
                  <input
                    type="text"
                    required
                    value={newProject.title}
                    onChange={(e) => setNewProject(p => ({ ...p, title: e.target.value }))}
                    placeholder="e.g. 500 kWp Rooftop Solar for District Collectorate"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Category *</label>
                  <select
                    value={newProject.category}
                    onChange={(e) => setNewProject(p => ({ ...p, category: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  >
                    <option value="solar">Solar Energy EPC</option>
                    <option value="govt">Government Civil Tender</option>
                    <option value="construction">Private Civil Infrastructure</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Client Type *</label>
                  <select
                    value={newProject.clientType}
                    onChange={(e) => setNewProject(p => ({ ...p, clientType: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  >
                    <option value="Government">Government / Public Sector</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Industrial">Industrial</option>
                    <option value="Residential">Residential</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Department / Client Name</label>
                  <input
                    type="text"
                    value={newProject.department}
                    onChange={(e) => setNewProject(p => ({ ...p, department: e.target.value }))}
                    placeholder="e.g. Public Works Department (PWD)"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Tender / Work Order No.</label>
                  <input
                    type="text"
                    value={newProject.tenderNumber}
                    onChange={(e) => setNewProject(p => ({ ...p, tenderNumber: e.target.value }))}
                    placeholder="e.g. PWD/SOLAR/2024/T-118"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Capacity or Area *</label>
                  <input
                    type="text"
                    required
                    value={newProject.capacityOrArea}
                    onChange={(e) => setNewProject(p => ({ ...p, capacityOrArea: e.target.value }))}
                    placeholder="e.g. 500 kWp or 75,000 sq.ft"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Contract Budget</label>
                  <input
                    type="text"
                    value={newProject.budget}
                    onChange={(e) => setNewProject(p => ({ ...p, budget: e.target.value }))}
                    placeholder="e.g. ₹ 2.85 Crores"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Location *</label>
                  <input
                    type="text"
                    required
                    value={newProject.location}
                    onChange={(e) => setNewProject(p => ({ ...p, location: e.target.value }))}
                    placeholder="City, District"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Status</label>
                  <select
                    value={newProject.status}
                    onChange={(e) => setNewProject(p => ({ ...p, status: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  >
                    <option value="Completed">Completed</option>
                    <option value="Ongoing">Ongoing</option>
                    <option value="Under Tender">Under Tender</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-slate-700 font-bold mb-1">Cover Image URL</label>
                  <input
                    type="url"
                    value={newProject.image}
                    onChange={(e) => setNewProject(p => ({ ...p, image: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-slate-700 font-bold mb-1">Description *</label>
                  <textarea
                    rows={2}
                    required
                    value={newProject.description}
                    onChange={(e) => setNewProject(p => ({ ...p, description: e.target.value }))}
                    placeholder="Technical scope, engineering standards, or equipment deployed..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 resize-none"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingProject}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-5 py-2 rounded-xl font-bold transition-all disabled:opacity-50"
                >
                  {submittingProject ? 'Saving...' : 'Add Project to Portfolio'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
