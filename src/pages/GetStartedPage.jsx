import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Briefcase, UserCheck, X, LogIn, UserPlus, Zap, Building2 } from 'lucide-react';
import { useBrief } from '../context/BriefContext';
import { RevealWords, RevealBlock } from '../components/ScrollReveal';

export default function GetStartedPage() {
  const [selectedRole, setSelectedRole] = useState(null); // 'freelancer' | 'client' | null
  const navigate = useNavigate();
  const { loginDemo } = useBrief();

  const handleDemo = (role) => {
    loginDemo(role);
    navigate(role === 'freelancer' ? '/freelancer/dashboard' : '/client/dashboard');
  };

  return (
    <div className="min-h-screen flow-bg flex flex-col justify-center items-center relative px-4 py-16">
      <button
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 px-5 py-2.5 bg-white/5 hover:bg-white/10 text-slate-200 font-medium rounded-full border border-white/10 inline-flex items-center gap-2 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <div className="max-w-4xl w-full mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            BriefReady Workflow Entry
          </span>
          <RevealWords
            as="h1"
            text="Choose Your Role"
            className="text-3xl sm:text-4xl font-extrabold text-white mt-2"
            highlightMap={{ role: 'text-[#7C69EF]' }}
          />
          <p className="text-slate-400 mt-2 max-w-xl mx-auto">
            Select whether you are scoping a project request as a Freelancer / Team or reviewing and confirming project scope as a Client.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          {/* Freelancer Role Card */}
          <RevealBlock delayMs={80}>
            <button
              type="button"
              onClick={() => setSelectedRole('freelancer')}
              className="w-full h-full flow-card flow-card-hover rounded-2xl p-8 text-center flex flex-col items-center cursor-pointer border-2 border-white/10 hover:border-[#5B4DFB] group"
            >
              <div className="w-24 h-24 rounded-2xl bg-[#5B4DFB]/15 border border-[#5B4DFB]/35 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                <Briefcase className="w-12 h-12 text-indigo-400" />
              </div>
              <span className="text-2xl font-bold text-white">Freelancer / Builder</span>
              <p className="text-slate-400 mt-3 text-sm leading-relaxed">
                Paste client requests, extract evidence-linked requirements, build the Interactive Scope Map, run the Impact Simulator, and share briefs with clients.
              </p>
              <span className="mt-6 text-xs font-semibold px-4 py-1.5 rounded-full bg-[#5B4DFB]/20 text-indigo-300 border border-[#5B4DFB]/30">
                Open Freelancer Workflow →
              </span>
            </button>
          </RevealBlock>

          {/* Client Role Card */}
          <RevealBlock delayMs={180}>
            <button
              type="button"
              onClick={() => setSelectedRole('client')}
              className="w-full h-full flow-card flow-card-hover rounded-2xl p-8 text-center flex flex-col items-center cursor-pointer border-2 border-white/10 hover:border-emerald-400 group"
            >
              <div className="w-24 h-24 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                <UserCheck className="w-12 h-12 text-emerald-400" />
              </div>
              <span className="text-2xl font-bold text-white">Client / Stakeholder</span>
              <p className="text-slate-400 mt-3 text-sm leading-relaxed">
                Review shared project briefs, inspect confirmed vs. pending vs. missing items, answer clarification questions, and confirm final project scope.
              </p>
              <span className="mt-6 text-xs font-semibold px-4 py-1.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                Open Client Workflow →
              </span>
            </button>
          </RevealBlock>
        </div>

        {/* Partner CTA banner below role cards */}
        <RevealBlock delayMs={240}>
          <div className="flow-card rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Representing an Agency, Studio, or Incubator?</p>
                <p className="text-xs text-slate-400">Register your organization to standardize project briefs across teams.</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/partner-registration')}
              className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-indigo-300 border border-[#5B4DFB]/40 text-sm font-semibold shrink-0 transition-colors"
            >
              Partner with Us
            </button>
          </div>
        </RevealBlock>
      </div>

      {/* Role Action Modal */}
      {selectedRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="flow-card rounded-2xl w-full max-w-md overflow-hidden border border-white/15">
            <div className="relative p-6 border-b border-white/10">
              <h2 className="text-2xl font-bold text-center text-white">
                {selectedRole === 'freelancer' ? 'Welcome Freelancer' : 'Welcome Client'}
              </h2>
              <p className="text-xs text-center text-slate-400 mt-1">
                {selectedRole === 'freelancer'
                  ? 'Access your Requirement Intelligence Engine & Scope Workspace'
                  : 'Review shared briefs, answer questions & confirm scope'}
              </p>
              <button
                onClick={() => setSelectedRole(null)}
                className="absolute right-4 top-4 text-slate-400 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-3.5">
              <button
                onClick={() => handleDemo(selectedRole)}
                className="w-full flow-glow-btn text-white p-4 rounded-xl font-semibold flex items-center justify-center gap-2.5"
              >
                <Zap className="w-5 h-5 text-amber-300" />
                Instant Demo Login ({selectedRole === 'freelancer' ? 'Vedant • Freelancer' : 'Aarav • Client'})
              </button>

              <button
                onClick={() => navigate(`/login?role=${selectedRole}`)}
                className="w-full flex items-center justify-center gap-3 p-3.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-slate-100 font-medium transition-all"
              >
                <LogIn className="w-4 h-4 text-indigo-400" />
                Sign In with Account
              </button>

              <button
                onClick={() => navigate(`/register?role=${selectedRole}`)}
                className="w-full flex items-center justify-center gap-3 p-3.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-slate-100 font-medium transition-all"
              >
                <UserPlus className="w-4 h-4 text-emerald-400" />
                Create New {selectedRole === 'freelancer' ? 'Freelancer' : 'Client'} Account
              </button>

              <button
                onClick={() => setSelectedRole(null)}
                className="w-full flex items-center justify-center gap-2 p-2.5 rounded-xl border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 text-xs font-semibold transition-all"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Choose Role
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
