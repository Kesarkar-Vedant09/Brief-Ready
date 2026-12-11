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

export default function ClientMyProjectsTab({ ctx }) {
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
          {activeNav === 'projects' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveNav('dashboard')}
                    className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back
                  </button>
                  <div>
                    <h2 className="text-xl font-bold text-white">My Project Requests ({filteredMyProjects.length})</h2>
                    <p className="text-xs text-slate-400">
                      Showing only briefs submitted by <strong className="text-emerald-400">{user?.email}</strong>.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveNav('new')}
                  className="flow-glow-btn text-white px-4 py-2 rounded-xl text-xs font-semibold"
                >
                  + New Project Request
                </button>
              </div>

              {filteredMyProjects.length === 0 ? (
                <div className="flow-card rounded-2xl p-10 text-center space-y-3">
                  <p className="text-sm text-slate-300">
                    You haven&apos;t submitted any project requests under <strong>{user?.email}</strong> yet.
                  </p>
                  <button
                    onClick={() => setActiveNav('dashboard')}
                    className="flow-glow-btn text-white px-5 py-2.5 rounded-xl text-xs font-semibold"
                  >
                    Analyse &amp; Submit Your First Request
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-4 space-y-2.5">
                    {filteredMyProjects.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          setSelectedProjId(p.id);
                          setQuestionDrafts(p.clarificationQuestions || []);
                        }}
                        className={`w-full text-left p-4 rounded-xl border transition-all space-y-1.5 ${
                          selectedProject?.id === p.id
                            ? 'flow-card border-[#5B4DFB]'
                            : 'bg-[#0D101D] border-white/10'
                        }`}
                      >
                        <div className="text-sm font-bold text-white">{p.projectName}</div>
                        <div className="text-[11px] text-slate-400">Status: {p.status.replace(/_/g, ' ')}</div>
                      </button>
                    ))}
                  </div>

                  {selectedProject && (
                    <div className="lg:col-span-8 space-y-5">
                      {selectedProject.status === 'UPDATED_SCOPE' && (
                        <div className="flow-card rounded-2xl p-5 border-2 border-[#5B4DFB] space-y-3">
                          <h3 className="text-base font-bold text-white">Is the Updated Scope Correct?</h3>
                          <div className="flex flex-wrap gap-3">
                            <button
                              onClick={() => {
                                clientDecisionOnUpdatedScope(selectedProject.id, true);
                                notify('Scope confirmed! Finalized Project Understanding.');
                              }}
                              className="px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs inline-flex items-center gap-1.5"
                            >
                              <ThumbsUp className="w-4 h-4" /> Yes — Confirm Scope
                            </button>
                            <button
                              onClick={() => {
                                clientDecisionOnUpdatedScope(selectedProject.id, false, revisionNote || 'Needs adjustments');
                                notify('Requested changes from Freelancer.');
                              }}
                              className="px-5 py-2.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-200 font-bold text-xs inline-flex items-center gap-1.5"
                            >
                              <ThumbsDown className="w-4 h-4" /> No — Request Revisions
                            </button>
                          </div>
                        </div>
                      )}

                      <ScopeMapFlow project={selectedProject} readOnly />

                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          submitClientResponses(selectedProject.id, questionDrafts, revisionNote);
                          notify('Clarification answers sent to Freelancer!');
                        }}
                        className="flow-card rounded-2xl p-5 space-y-4"
                      >
                        <h3 className="text-sm font-bold text-white">Clarification Questions</h3>
                        {(questionDrafts.length ? questionDrafts : selectedProject.clarificationQuestions || []).map((q, idx) => (
                          <div key={q.id} className="p-3 rounded-xl bg-[#0D101D] border border-white/10 space-y-2">
                            <div className="text-xs font-semibold text-white">
                              {idx + 1}. {q.question}
                            </div>
                            <input
                              type="text"
                              value={q.answer || ''}
                              onChange={(e) =>
                                setQuestionDrafts((prev) =>
                                  (prev.length ? prev : selectedProject.clarificationQuestions).map((x) =>
                                    x.id === q.id ? { ...x, answer: e.target.value } : x
                                  )
                                )
                              }
                              placeholder="Type your answer..."
                              className="w-full px-3 py-2 rounded-lg bg-[#151829] border border-white/10 text-xs text-white outline-none"
                            />
                          </div>
                        ))}
                        <button type="submit" className="flow-glow-btn text-white px-5 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5">
                          <Send className="w-3.5 h-3.5" /> Submit Answers to Freelancer
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
    </>
  );
}
