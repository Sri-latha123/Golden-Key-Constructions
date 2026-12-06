import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, ShieldCheck, Sun, Building2, PhoneCall } from 'lucide-react';
import { api } from '../services/api';

export default function InquiryModal({ isOpen, onClose, initialData = {} }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    division: 'Solar Energy',
    projectType: 'Residential Rooftop (PM Surya Ghar Subsidy)',
    location: '',
    roofAreaOrPlotSize: '',
    estimatedBudget: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData(prev => ({
        ...prev,
        ...initialData
      }));
    }
  }, [initialData]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await api.submitInquiry(formData);
      if (res.success) {
        setSuccess(true);
      } else {
        setError(res.message || 'Submission failed. Please verify details.');
      }
    } catch (err) {
      setError(err.message || 'Network error occurred while submitting.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSuccess(false);
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={handleReset}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 p-2 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 heading-font">
              Inquiry Registered Successfully!
            </h3>
            <p className="text-slate-600 text-sm max-w-md mx-auto">
              Thank you, <strong className="text-slate-900">{formData.name}</strong>. A dedicated GoldenKey technical engineer will reach out to you within 24 hours to schedule your site inspection and discuss government subsidy details.
            </p>
            <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl text-xs text-amber-800 text-left">
              <strong>Govt Subsidy Notice:</strong> Keep your latest electricity bill and proof of roof ownership handy for the site feasibility survey.
            </div>
            <button
              onClick={handleReset}
              className="mt-4 bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 py-2.5 rounded-xl transition-all"
            >
              Done / Close
            </button>
          </div>
        ) : (
          <div>
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center gap-2 text-amber-600 font-bold text-xs uppercase tracking-wider mb-1">
                <ShieldCheck className="w-4 h-4" />
                <span>Free Site Survey & Turnkey Consultation</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 heading-font">
                Request Project Quotation
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Share your requirements for Solar EPC or Civil / Government Infrastructure contracts.
              </p>
            </div>

            {error && (
              <div className="mb-4 bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-xl">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
              {/* Division Selector */}
              <div>
                <label className="block text-slate-700 font-bold mb-1.5">
                  Select Division *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Solar Energy', icon: Sun },
                    { label: 'Civil Construction', icon: Building2 },
                    { label: 'Govt Tender Inquiry', icon: ShieldCheck }
                  ].map(item => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, division: item.label }))}
                      className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-xs font-bold transition-all ${
                        formData.division === item.label
                          ? 'border-amber-500 bg-amber-50/80 text-amber-900 ring-2 ring-amber-400/20'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <item.icon className="w-4 h-4 mb-1 text-amber-600" />
                      <span className="text-center">{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">
                    Full Name / Company Representative *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Ramesh Chandra"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Email & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">
                    Official / Personal Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">
                    Project City / Location *
                  </label>
                  <input
                    type="text"
                    name="location"
                    required
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="City, District or State"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Scope & Size Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">
                    {formData.division === 'Solar Energy' ? 'Roof Area (sq.ft) / Desired kW' : 'Plot / Floor Area (sq.ft)'}
                  </label>
                  <input
                    type="text"
                    name="roofAreaOrPlotSize"
                    value={formData.roofAreaOrPlotSize}
                    onChange={handleChange}
                    placeholder="e.g. 500 sq.ft or 5 kWp"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">
                    Estimated Budget / Scope
                  </label>
                  <input
                    type="text"
                    name="estimatedBudget"
                    value={formData.estimatedBudget}
                    onChange={handleChange}
                    placeholder="e.g. ₹ 2 Lakhs or Govt Tender"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  Specific Requirements / Tender Details
                </label>
                <textarea
                  name="message"
                  rows={2}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about the site, net metering connection, or architectural drawings..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 resize-none"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white font-bold py-3 rounded-xl shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                {loading ? (
                  <span>Submitting to Engineering Team...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Request & Schedule Inspection</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
