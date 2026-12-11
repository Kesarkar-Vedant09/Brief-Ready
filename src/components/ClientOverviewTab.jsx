import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import {
  LayoutDashboard,
  PlusCircle,
  FolderKanban,
  HelpCircle,
  Search,
  Bell,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Download,
  Send,
  Sparkles,
  FileText,
  Edit3,
  Menu,
  X,
  LogOut,
  ThumbsUp,
  ThumbsDown,
  ArrowRightLeft,
  GitBranch,
  BarChart3,
  Trash2,
} from 'lucide-react';
import { analyzeClientRequest, SAMPLE_REQUESTS, buildDraftBriefText } from '../engine/briefEngine';
import ScopeMapFlow from './ScopeMapFlow';

export default function ClientOverviewTab({ ctx }) {
  const {
    activeNav, user, firstName, requestText, setRequestText, projectTitle, setProjectTitle,
    liveAnalysis, setLiveAnalysis, editingDraft, setEditingDraft, customDraftText, setCustomDraftText,
    handleAnalyse, handleSaveAndSend, handleDownloadPdf, confirmedCount, unclearCount, missingCount,
    analysisPct, ringData, filteredMyProjects, selectedProject, setSelectedProjId,
    questionDrafts, setQuestionDrafts, revisionNote, setRevisionNote, setActiveNav,
    submitClientResponses, clientDecisionOnUpdatedScope, notify,
  } = ctx;
  return (
    <>
          {(activeNav === 'dashboard' || activeNav === 'new') && (
            <>
              {/* Greeting Banner */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                    Hello {firstName}! 👋
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    Let&apos;s analyse your project request and get complete clarity before building.
                  </p>
                </div>

                <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl flow-card border border-emerald-500/30 self-start">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span className="text-xs font-semibold text-white">Your project analysis is ready!</span>
                </div>
              </div>

              {/* Row 1: Your Project Request + 3 KPI Cards + Requirement Intelligence */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                {/* Left: Card 1 Your Project Request */}
                <div className="xl:col-span-5 flow-card rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-full bg-[#5B4DFB] text-white text-xs font-bold flex items-center justify-center">
                        1
                      </span>
                      <h2 className="text-sm font-bold text-white">Your Project Request</h2>
                    </div>
                    <button
                      onClick={() => setRequestText('')}
                      className="text-xs text-slate-400 hover:text-rose-400 inline-flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Clear
                    </button>
                  </div>

                  <input
                    type="text"
                    value={projectTitle}
                    onChange={(e) => setProjectTitle(e.target.value)}
                    placeholder="Project Title (e.g. Clothing Brand Store)"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0D101D] border border-white/10 text-xs font-semibold text-white outline-none focus:border-[#5B4DFB]"
                  />

                  <textarea
                    rows={5}
                    maxLength={2000}
                    value={requestText}
                    onChange={(e) => setRequestText(e.target.value)}
                    placeholder="Describe what you want built..."
                    className="w-full p-3.5 rounded-xl bg-[#0D101D] border border-white/15 text-xs sm:text-sm text-slate-100 leading-relaxed outline-none focus:border-[#5B4DFB]"
                  />

                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>{requestText.length}/2000</span>
                    <span>Only visible in your workspace until sent</span>
                  </div>

                  <button
                    type="button"
                    onClick={handleAnalyse}
                    className="w-full flow-glow-btn text-white py-3 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    Analyse Request →
                  </button>

                  <select
                    onChange={(e) => {
                      const s = SAMPLE_REQUESTS.find((x) => x.id === e.target.value);
                      if (s) {
                        setProjectTitle(s.projectName);
                        setRequestText(s.text);
                        setLiveAnalysis(analyzeClientRequest(s.text));
                      }
                    }}
                    defaultValue=""
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D101D] border border-white/10 text-xs text-slate-300 outline-none"
                  >
                    <option value="" disabled>
                      💡 Try an Example Request...
                    </option>
                    {SAMPLE_REQUESTS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Right: 3 KPI Stat Cards + Requirement Intelligence 3-Column Panel */}
                <div className="xl:col-span-7 space-y-5">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="flow-card rounded-2xl p-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xl font-extrabold text-white">{confirmedCount}</div>
                        <div className="text-xs font-semibold text-emerald-400">Confirmed</div>
                        <div className="text-[10px] text-slate-400 hidden sm:block">Clear requirements</div>
                      </div>
                    </div>

                    <div className="flow-card rounded-2xl p-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                        <AlertTriangle className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xl font-extrabold text-white">{unclearCount}</div>
                        <div className="text-xs font-semibold text-amber-400">Unclear</div>
                        <div className="text-[10px] text-slate-400 hidden sm:block">Need clarification</div>
                      </div>
                    </div>

                    <div className="flow-card rounded-2xl p-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0">
                        <XCircle className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xl font-extrabold text-white">{missingCount}</div>
                        <div className="text-xs font-semibold text-rose-400">Missing</div>
                        <div className="text-[10px] text-slate-400 hidden sm:block">Not specified</div>
                      </div>
                    </div>
                  </div>

                  {/* Requirement Intelligence */}
                  <div className="flow-card rounded-2xl p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-white flex items-center gap-2">
                        <BarChart3 className="w-4 h-4 text-indigo-400" />
                        Requirement Intelligence
                      </h3>
                      <span className="text-xs text-indigo-400 font-semibold">Evidence-Linked</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 p-3 space-y-2">
                        <div className="text-xs font-bold text-emerald-400">Confirmed</div>
                        {(liveAnalysis?.confirmed || []).map((c) => (
                          <div key={c.id} className="text-xs text-slate-200 flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span className="truncate">{c.title}</span>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 p-3 space-y-2">
                        <div className="text-xs font-bold text-amber-400">Unclear</div>
                        {(liveAnalysis?.unclear || []).map((u) => (
                          <div key={u.id} className="text-xs text-slate-200 flex items-center gap-1.5">
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                            <span className="truncate">{u.title}</span>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-xl bg-rose-500/10 border border-rose-500/25 p-3 space-y-2">
                        <div className="text-xs font-bold text-rose-400">Missing</div>
                        {(liveAnalysis?.missing || []).slice(0, 4).map((m) => (
                          <div key={m.id} className="text-xs text-slate-200 flex items-center gap-1.5">
                            <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                            <span className="truncate">{m.title}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 2: Project Overview Ring + Project Scope Map Preview + Impact Preview */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Project Overview Donut */}
                <div className="lg:col-span-4 flow-card rounded-2xl p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <FileText className="w-4 h-4 text-indigo-400" />
                      Project Overview
                    </h3>
                    <button
                      onClick={() => setActiveNav('projects')}
                      className="text-xs text-indigo-400 font-semibold"
                    >
                      View Details →
                    </button>
                  </div>

                  <div className="flex items-center gap-4 my-2">
                    <div className="w-32 h-32 relative shrink-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={ringData} innerRadius={42} outerRadius={56} paddingAngle={4} dataKey="value">
                            {ringData.map((d, i) => (
                              <Cell key={i} fill={d.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <span className="text-lg font-extrabold text-white">{analysisPct}%</span>
                        <span className="text-[9px] text-slate-400">Analysed</span>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="text-emerald-400 font-semibold">● {confirmedCount} Confirmed</div>
                      <div className="text-amber-400 font-semibold">● {unclearCount} Unclear</div>
                      <div className="text-rose-400 font-semibold">● {missingCount} Missing</div>
                    </div>
                  </div>
                </div>

                {/* Project Scope Map Preview */}
                <div className="lg:col-span-5 flow-card rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <GitBranch className="w-4 h-4 text-indigo-400" />
                      Project Scope Map
                    </h3>
                    <span className="text-xs text-indigo-400 font-semibold">Interactive Flow</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0D101D] border border-white/10 space-y-2">
                    {(liveAnalysis?.scopeItems || []).slice(0, 3).map((it) => (
                      <div key={it.id} className="flex items-center justify-between text-xs p-2 rounded-lg bg-[#151829]">
                        <span className="text-white font-medium truncate">{it.title}</span>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                            it.bucket === 'IN_SCOPE'
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : it.bucket === 'PENDING'
                              ? 'bg-amber-500/20 text-amber-300'
                              : 'bg-slate-500/20 text-slate-300'
                          }`}
                        >
                          {it.bucket.replace('_', ' ')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Scope Impact Simulator Card */}
                <div className="lg:col-span-3 flow-card rounded-2xl p-5 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="text-sm font-bold text-white">Scope Impact</h3>
                    <p className="text-[11px] text-slate-400">Clear vs. Unresolved items</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 items-end pt-2">
                    <div className="text-center space-y-1">
                      <div className="text-xs font-bold text-white">100%</div>
                      <div className="h-14 rounded-xl bg-gradient-to-t from-[#5B4DFB] to-[#7C69EF]" />
                      <div className="text-[10px] text-slate-400">Current Scope</div>
                    </div>
                    <div className="text-center space-y-1">
                      <div className="text-xs font-bold text-cyan-300">+{unclearCount * 12}%</div>
                      <div className="h-20 rounded-xl bg-gradient-to-t from-[#4F46E5] to-cyan-400" />
                      <div className="text-[10px] text-slate-400">If Clarified</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Bar: Your Project Brief (Draft) (mirrors Uploaded Image 1 bottom bar) */}
              <div className="flow-card rounded-2xl p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-[#5B4DFB]/20 text-indigo-400">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">Your Project Brief (Draft)</h3>
                      <p className="text-xs text-slate-400">
                        A structured summary of your project requirements — ready to send to a Freelancer.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setCustomDraftText(customDraftText || liveAnalysis?.draftBrief || '');
                        setEditingDraft(!editingDraft);
                      }}
                      className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-white inline-flex items-center gap-1.5"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      {editingDraft ? 'Done Editing' : 'Edit'}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDownloadPdf(customDraftText || liveAnalysis?.draftBrief, projectTitle)}
                      className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-white inline-flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5 text-indigo-400" />
                      Download PDF
                    </button>

                    <button
                      type="button"
                      onClick={handleSaveAndSend}
                      className="flow-glow-btn text-white px-5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      Save &amp; Send to Freelancer
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {editingDraft && (
                  <textarea
                    rows={10}
                    value={customDraftText}
                    onChange={(e) => setCustomDraftText(e.target.value)}
                    className="w-full p-4 rounded-xl bg-[#0D101D] border border-white/15 font-mono text-xs text-slate-200 outline-none"
                  />
                )}
              </div>
            </>
          )}
    </>
  );
}
