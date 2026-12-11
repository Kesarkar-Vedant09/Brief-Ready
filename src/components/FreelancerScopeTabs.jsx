import React from 'react';
import { Link } from 'react-router-dom';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  LayoutDashboard,
  Users,
  CheckSquare,
  IndianRupee,
  Sparkles,
  GitBranch,
  Calculator,
  BookOpen,
  FileText,
  MessageSquare,
  Plus,
  Search,
  Bell,
  Copy,
  Check,
  Download,
  Share2,
  Quote,
  AlertTriangle,
  HelpCircle,
  CheckCircle2,
  XCircle,
  LogOut,
  ArrowRightLeft,
  X,
  RotateCcw,
  Calendar,
  Mail,
  Phone,
  Building2,
  Clock,
  TrendingUp,
  ArrowLeft,
  Menu,
  Layers,
} from 'lucide-react';
import { SAMPLE_REQUESTS, buildDraftBriefText } from '../engine/briefEngine';
import ScopeMapFlow from './ScopeMapFlow';
import ScopeImpactSimulator from './ScopeImpactSimulator';
import MatrixAcceptanceLedger from './MatrixAcceptanceLedger';

const STATUS_BADGES = {
  DRAFT: { label: 'Draft', cls: 'bg-slate-500/20 text-slate-300 border-slate-500/30' },
  SHARED_WITH_CLIENT: { label: 'Shared with Client', cls: 'bg-[#5B4DFB]/20 text-indigo-300 border-[#5B4DFB]/35' },
  CLIENT_RESPONDED: { label: 'Client Responded', cls: 'bg-amber-500/20 text-amber-300 border-amber-500/35' },
  UPDATED_SCOPE: { label: 'Updated Scope Sent', cls: 'bg-purple-500/20 text-purple-300 border-purple-500/35' },
  FINALIZED: { label: 'Finalized Scope', cls: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/35' },
};

const PRIORITY_DOTS = {
  'At Risk': 'bg-amber-400 text-amber-300',
  'High Priority': 'bg-rose-500 text-rose-300',
  'Medium Priority': 'bg-yellow-400 text-yellow-300',
  'Low Priority': 'bg-emerald-400 text-emerald-300',
};

export default function FreelancerScopeTabs({ ctx }) {
  const {
    activeTab, trendRange, setTrendRange, searchQuery, setShowNewModal, setShowMemberModal,
    setShowTaskModal, setShowGroupModal, copied, projects, teamMembers, freelancerGroups, tasks,
    activeProject, requestDraft, setRequestDraft, selectProject, newForm, setNewForm,
    memberForm, setMemberForm, groupForm, setGroupForm, taskForm, setTaskForm,
    notify, switchTab, handleCreateProject, handleCopyBrief, handleExportPdf,
    completedTasksCount, inProgressTasksCount, todoTasksCount, upcomingDeadlinesCount,
    totalBudget, totalEarned, respondedCount, filteredProjects, trendData, taskDistData,
    earningsChartData, getMember, updateProject, reanalyzeProject, shareWithClient,
    applyClientResponsesToBrief, addTeamMember, addFreelancerGroup, joinFreelancerGroup,
    addTask, cycleTaskStatus, recordPayment, showNewModal, showMemberModal, showTaskModal, showGroupModal,
  } = ctx;
  return (
    <>
          {activeTab === 'analyzer' && activeProject && (
            <div className="space-y-6">
              <div className="flow-card rounded-2xl p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-white">
                      1. Client Request Input &amp; Requirement Intelligence Engine
                    </h2>
                    <p className="text-xs text-slate-400">
                      Paste the original client chat/email below. Works identically Online and Offline.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SAMPLE_REQUESTS.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setRequestDraft(s.text);
                          reanalyzeProject(activeProject.id, s.text);
                          notify(`Loaded & analyzed sample: "${s.title}"`);
                        }}
                        className="text-[11px] px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-indigo-300 border border-white/10"
                      >
                        Sample: {s.title}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  rows={4}
                  value={requestDraft}
                  onChange={(e) => setRequestDraft(e.target.value)}
                  placeholder="Paste client chat or email here..."
                  className="w-full p-4 rounded-xl bg-[#0D101D] border border-white/15 text-sm text-white focus:border-[#5B4DFB] outline-none leading-relaxed"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-400">
                    Rule Engine: Keyword dictionary + Vague-word detector + Evidence Guard (Zero external AI)
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      reanalyzeProject(activeProject.id, requestDraft);
                      notify('Requirement Intelligence Engine & Evidence Guard re-run complete!');
                    }}
                    className="flow-glow-btn text-white px-6 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    Analyse Request
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="flow-card rounded-2xl p-5 border-t-4 border-emerald-400 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" /> Confirmed ({activeProject.confirmed?.length || 0})
                    </span>
                    <span className="text-[10px] text-slate-400">Exact quote verified</span>
                  </div>
                  <div className="space-y-2.5">
                    {(activeProject.confirmed || []).map((item) => (
                      <div key={item.id} className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1.5">
                        <div className="text-sm font-semibold text-white">{item.title}</div>
                        <div className="text-[11px] text-emerald-300 flex items-start gap-1.5">
                          <Quote className="w-3 h-3 shrink-0 mt-0.5" />
                          <span>&ldquo;{item.quote}&rdquo;</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flow-card rounded-2xl p-5 border-t-4 border-amber-400 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4" /> Unclear ({activeProject.unclear?.length || 0})
                    </span>
                    <span className="text-[10px] text-slate-400">Vague wording</span>
                  </div>
                  <div className="space-y-2.5">
                    {(activeProject.unclear || []).length === 0 ? (
                      <p className="text-xs text-slate-500 italic">No ambiguous terms detected.</p>
                    ) : (
                      activeProject.unclear.map((item) => (
                        <div key={item.id} className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-1.5">
                          <div className="text-sm font-semibold text-white">{item.title}</div>
                          {item.quote && (
                            <div className="text-[11px] text-amber-300">Quote: &ldquo;{item.quote}&rdquo;</div>
                          )}
                          <p className="text-[11px] text-slate-300">{item.reason}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="flow-card rounded-2xl p-5 border-t-4 border-rose-500 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                      <XCircle className="w-4 h-4" /> Missing ({activeProject.missing?.length || 0})
                    </span>
                    <span className="text-[10px] text-slate-400">To be confirmed</span>
                  </div>
                  <div className="space-y-2.5">
                    {(activeProject.missing || []).length === 0 ? (
                      <p className="text-xs text-emerald-400">All essential dimensions covered!</p>
                    ) : (
                      activeProject.missing.map((item) => (
                        <div key={item.id} className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1">
                          <div className="text-sm font-semibold text-white">{item.title}</div>
                          <p className="text-[11px] text-rose-200/80">{item.reason}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              <ScopeMapFlow
                project={activeProject}
                onUpdateScopeItems={(nextItems) =>
                  updateProject(activeProject.id, (p) => {
                    const updated = { ...p, scopeItems: nextItems };
                    return { ...updated, draftBrief: buildDraftBriefText(updated) };
                  })
                }
              />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="flow-card rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-white">Hidden Dependency Detector</h3>
                      <p className="text-xs text-slate-400">Suggestions stay separate from confirmed items.</p>
                    </div>
                    <span className="text-[10px] px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 font-bold">
                      {activeProject.hiddenDependencies?.length || 0} Detected
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {(activeProject.hiddenDependencies || []).map((dep) => (
                      <div key={dep.id} className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-amber-300">{dep.title}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-400">
                            Trigger: &ldquo;{dep.triggeredBy}&rdquo;
                          </span>
                        </div>
                        <p className="text-xs text-slate-300">{dep.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flow-card rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-white">Generated Clarification Questions</h3>
                      <p className="text-xs text-slate-400">Ready to send to client with suggested options.</p>
                    </div>
                    <span className="text-[10px] px-2.5 py-1 rounded-full bg-[#5B4DFB]/20 text-indigo-300 border border-[#5B4DFB]/35 font-bold">
                      {activeProject.clarificationQuestions?.length || 0} Questions
                    </span>
                  </div>
                  <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                    {(activeProject.clarificationQuestions || []).map((q, idx) => (
                      <div key={q.id} className="p-3.5 rounded-xl bg-[#0D101D] border border-white/10 space-y-2">
                        <div className="flex items-start gap-2">
                          <HelpCircle className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                          <div>
                            <div className="text-xs font-semibold text-white">
                              {idx + 1}. {q.question}
                            </div>
                            <div className="text-[10px] text-slate-400 mt-0.5">Source: {q.source}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= IMPACT SIMULATOR ================= */}
          {activeTab === 'simulator' && activeProject && (
            <ScopeImpactSimulator
              project={activeProject}
              onSaveImpact={(impactComparison) => updateProject(activeProject.id, { impactComparison })}
            />
          )}

          {/* ================= MATRIX & LEDGER ================= */}
          {activeTab === 'matrix' && activeProject && (
            <MatrixAcceptanceLedger
              project={activeProject}
              onUpdateMatrix={(responsibilityMatrix) => updateProject(activeProject.id, { responsibilityMatrix })}
              onUpdateAcceptance={(acceptanceGroups) => updateProject(activeProject.id, { acceptanceGroups })}
              onUpdateLedger={(decisionLedger) => updateProject(activeProject.id, { decisionLedger })}
            />
          )}

          {/* ================= BRIEF PACK ================= */}
          {activeTab === 'brief' && activeProject && (
            <div className="flow-card rounded-2xl p-6 space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    Project Agreement Pack (Editable &amp; Shareable Brief)
                  </h2>
                  <p className="text-xs text-slate-400">
                    Edit inline, copy with one click, download PDF, or share straight to the Client Portal.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-white inline-flex items-center gap-1.5"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copied!' : 'Copy Brief'}
                  </button>

                  <button
                    type="button"
                    onClick={handleExportPdf}
                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-white inline-flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4 text-indigo-400" />
                    Export PDF
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      shareWithClient(activeProject.id);
                      notify(`Project shared with ${activeProject.clientName} (${activeProject.shareCode})!`);
                    }}
                    className="flow-glow-btn text-white px-5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <Share2 className="w-4 h-4" />
                    Share with Client
                  </button>
                </div>
              </div>

              <textarea
                rows={18}
                value={activeProject.draftBrief || buildDraftBriefText(activeProject)}
                onChange={(e) => updateProject(activeProject.id, { draftBrief: e.target.value })}
                className="w-full p-5 rounded-2xl bg-[#0D101D] border border-white/15 font-mono text-xs sm:text-sm text-slate-200 leading-relaxed outline-none focus:border-[#5B4DFB]"
              />
            </div>
          )}

          {/* ================= CLIENT RESPONSES ================= */}
          {activeTab === 'responses' && activeProject && (
            <div className="space-y-5">
              <div className="flow-card rounded-2xl p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-white">Freelancer Reviews Client Responses</h2>
                    <p className="text-xs text-slate-400">
                      Review answers &amp; comments submitted by {activeProject.clientName}, then update the project brief and Decision Ledger.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      applyClientResponsesToBrief(activeProject.id);
                      notify('Updated Project Brief & Decision Ledger! Sent updated scope back to Client.');
                    }}
                    className="flow-glow-btn text-white px-5 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 self-start"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Update Project Brief &amp; Decisions
                  </button>
                </div>

                {activeProject.generalClientFeedback && (
                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
                    <strong>Client General Comment:</strong> {activeProject.generalClientFeedback}
                  </div>
                )}

                <div className="space-y-3">
                  {(activeProject.clarificationQuestions || []).map((q, idx) => (
                    <div key={q.id} className="p-4 rounded-xl bg-[#0D101D] border border-white/10 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-white">
                          {idx + 1}. {q.question}
                        </span>
                        <span
                          className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold ${
                            q.answer || q.clientComment
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-slate-500/20 text-slate-400'
                          }`}
                        >
                          {q.answer || q.clientComment ? 'Answered' : 'Awaiting Client'}
                        </span>
                      </div>
                      {(q.answer || q.clientComment) && (
                        <div className="pl-3 border-l-2 border-emerald-400 space-y-1 text-xs">
                          {q.answer && <p className="text-emerald-300"><strong>Answer:</strong> {q.answer}</p>}
                          {q.clientComment && <p className="text-slate-300"><strong>Comment:</strong> {q.clientComment}</p>}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
    </>
  );
}
