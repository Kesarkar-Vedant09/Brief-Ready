import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  Globe,
  User,
  Mail,
  Phone,
  CheckCircle2,
  ArrowLeft,
  Users,
  Sparkles,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useBrief } from '../context/BriefContext';

export default function PartnerRegistrationPage() {
  const navigate = useNavigate();
  const { partners, registerPartner, loginDemo } = useBrief();

  const [form, setForm] = useState({
    organizationName: '',
    type: '',
    teamSize: '',
    website: '',
    contactPerson: '',
    email: '',
    phone: '',
    focusArea: '',
  });
  const [submittedEntry, setSubmittedEntry] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const created = registerPartner(form);
    setSubmittedEntry(created);
  };

  return (
    <div className="min-h-screen flow-bg flex flex-col">
      <Navbar />

      <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate('/')}
            className="mb-6 inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 text-sm font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>

          <div className="flow-card rounded-3xl overflow-hidden">
            {/* Header banner matching EcoFarming's Institution Registration banner in FlowAI dark indigo */}
            <div className="bg-gradient-to-br from-[#5B4DFB]/20 via-[#171B2E] to-[#111528] px-8 py-12 text-center border-b border-white/10">
              <div className="w-20 h-20 bg-[#5B4DFB]/20 border border-[#5B4DFB]/40 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#5B4DFB]/20">
                <Building2 className="w-10 h-10 text-indigo-400" />
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
                Partner With BriefReady
              </h1>
              <p className="text-slate-300 max-w-2xl mx-auto text-base sm:text-lg">
                Join our network of software studios, freelance collectives, college incubators, and product teams standardizing clear, zero-guess project scopes.
              </p>
            </div>

            {submittedEntry ? (
              <div className="p-8 md:p-12 text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9 text-emerald-400" />
                </div>
                <h2 className="text-2xl font-bold text-white">Partnership Application Confirmed!</h2>
                <p className="text-slate-300 max-w-lg mx-auto text-sm">
                  Welcome aboard, <strong className="text-white">{submittedEntry.organizationName}</strong> ({submittedEntry.type}). Your partner profile is active and ready for team scope standardization.
                </p>

                <div className="max-w-md mx-auto rounded-2xl bg-[#0D101D] border border-white/10 p-5 text-left text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Contact Person:</span>
                    <span className="text-white font-medium">{submittedEntry.contactPerson}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Official Email:</span>
                    <span className="text-white font-medium">{submittedEntry.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Status:</span>
                    <span className="text-emerald-400 font-semibold">{submittedEntry.status}</span>
                  </div>
                </div>

                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    onClick={() => {
                      loginDemo('freelancer');
                      navigate('/freelancer/dashboard');
                    }}
                    className="flow-glow-btn text-white px-6 py-3 rounded-xl font-semibold text-sm inline-flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    Launch Team Scope Workspace
                  </button>
                  <button
                    onClick={() => setSubmittedEntry(null)}
                    className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 text-sm font-medium"
                  >
                    Register Another Partner
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-8">
                {/* Organization Details */}
                <div>
                  <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2 border-b border-white/10 pb-3">
                    <Building2 className="w-5 h-5 text-indigo-400" />
                    Organization / Studio Details
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300">Organization / Studio Name *</label>
                      <input
                        type="text"
                        name="organizationName"
                        required
                        value={form.organizationName}
                        onChange={handleChange}
                        placeholder="e.g. Marshall Phoenix Studio"
                        className="w-full px-4 py-3 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white focus:border-[#5B4DFB] outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300">Partner Type *</label>
                      <select
                        name="type"
                        required
                        value={form.type}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white focus:border-[#5B4DFB] outline-none"
                      >
                        <option value="">Select Type</option>
                        <option value="Software Agency / Studio">Software Agency / Studio</option>
                        <option value="Freelance Collective">Freelance Collective</option>
                        <option value="College / Tech Incubator">College / Tech Incubator</option>
                        <option value="Enterprise Product Team">Enterprise Product Team</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300">Team Size / Registration ID *</label>
                      <div className="relative">
                        <Users className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                        <input
                          type="text"
                          name="teamSize"
                          required
                          value={form.teamSize}
                          onChange={handleChange}
                          placeholder="e.g. 2-10 builders / Reg #BR-2026"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white focus:border-[#5B4DFB] outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300">Website (Optional)</label>
                      <div className="relative">
                        <Globe className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                        <input
                          type="url"
                          name="website"
                          value={form.website}
                          onChange={handleChange}
                          placeholder="https://yourstudio.dev"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white focus:border-[#5B4DFB] outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Information */}
                <div>
                  <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2 border-b border-white/10 pb-3">
                    <User className="w-5 h-5 text-indigo-400" />
                    Contact Information
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300">Contact Person Name *</label>
                      <input
                        type="text"
                        name="contactPerson"
                        required
                        value={form.contactPerson}
                        onChange={handleChange}
                        placeholder="Full Name"
                        className="w-full px-4 py-3 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white focus:border-[#5B4DFB] outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300">Official Email Address *</label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                        <input
                          type="email"
                          name="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="team@organization.com"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white focus:border-[#5B4DFB] outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300">Phone Number *</label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+91 98XXXXXXXX"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white focus:border-[#5B4DFB] outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300">Primary Scoping Goal</label>
                      <input
                        type="text"
                        name="focusArea"
                        value={form.focusArea}
                        onChange={handleChange}
                        placeholder="e.g. Reduce client rework, standardize briefs"
                        className="w-full px-4 py-3 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white focus:border-[#5B4DFB] outline-none"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full flow-glow-btn text-white py-4 rounded-xl font-bold text-base"
                >
                  Submit Partnership Request
                </button>
              </form>
            )}

            {partners.length > 0 && (
              <div className="px-8 pb-8">
                <div className="rounded-2xl bg-[#0D101D] border border-white/10 p-5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-3">
                    Recently Registered Partners ({partners.length})
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {partners.map((p) => (
                      <div key={p.id} className="p-3 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center">
                        <div>
                          <p className="text-sm font-semibold text-white">{p.organizationName}</p>
                          <p className="text-xs text-slate-400">{p.type} • {p.contactPerson}</p>
                        </div>
                        <span className="text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 font-medium">
                          Active
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
