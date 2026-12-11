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

export default function FreelancerManageTabs({ ctx }) {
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
          {activeTab === 'clients' && (
            <div className="space-y-5">
              <div className="flow-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    Client Directory &amp; Incoming Project Requests ({filteredProjects.length})
                  </h2>
                  <p className="text-xs text-slate-400">
                    Every client, their contact details, original pasted request, assigned builder, budget, deadline, and scope status.
                  </p>
                </div>
                <button
                  onClick={() => setShowNewModal(true)}
                  className="flow-glow-btn text-white px-5 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 self-start"
                >
                  <Plus className="w-4 h-4" />
                  Add Client &amp; Request
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {filteredProjects.map((p) => {
                  const badge = STATUS_BADGES[p.status] || STATUS_BADGES.DRAFT;
                  const member = getMember(p.assignedMemberId);
                  return (
                    <div key={p.id} className="flow-card flow-card-hover rounded-2xl p-6 space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-base font-bold text-white">{p.clientName}</h3>
                            <span className={`text-[10px] px-2.5 py-0.5 rounded-full border font-semibold ${badge.cls}`}>
                              {badge.label}
                            </span>
                            {p.isAutoIncoming && (
                              <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/35 font-semibold">
                                Auto-Received
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-indigo-300 font-semibold mt-0.5 flex items-center gap-1.5">
                            <Building2 className="w-3.5 h-3.5" />
                            {p.clientCompany || 'Independent Client'} • Project: {p.projectName}
                          </div>
                        </div>
                        <span className="text-xs font-mono text-slate-400 bg-[#0D101D] px-2.5 py-1 rounded-lg border border-white/10">
                          {p.shareCode}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 text-xs">
                        <div className="p-2.5 rounded-xl bg-[#0D101D] border border-white/10 flex items-center gap-2 text-slate-300 truncate">
                          <Mail className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                          <span className="truncate">{p.clientEmail}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#0D101D] border border-white/10 flex items-center gap-2 text-slate-300">
                          <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{p.clientPhone || '+91 98000 00000'}</span>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-[#0D101D] border border-white/10 space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                          Original Request Quote
                        </span>
                        <p className="text-xs text-slate-200 italic line-clamp-2">&ldquo;{p.originalQuote}&rdquo;</p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
                        <div className="flex items-center gap-3">
                          <span className="text-slate-400">
                            Budget: <strong className="text-emerald-400">₹{(p.budget || 0).toLocaleString('en-IN')}</strong>
                          </span>
                          <span className="text-slate-400">
                            Due: <strong className="text-white">{p.deadline}</strong>
                          </span>
                          <span className="text-slate-400">
                            Lead: <strong className="text-indigo-300">{member.name.split(' ')[0]}</strong>
                          </span>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              selectProject(p);
                              switchTab('analyzer');
                            }}
                            className="px-3.5 py-1.5 rounded-lg bg-[#5B4DFB] text-white font-semibold text-xs"
                          >
                            Analyze &amp; Scope
                          </button>
                          <button
                            onClick={() => {
                              selectProject(p);
                              switchTab('brief');
                            }}
                            className="px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 font-semibold text-xs"
                          >
                            Brief Pack
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================= TEAM & TASKS TAB + SAME-TYPE FREELANCER GROUPS ================= */}
          {activeTab === 'team' && (
            <div className="space-y-6">
              {/* Same-Type Project Freelancer Groups */}
              <div className="flow-card rounded-2xl p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-bold text-white flex items-center gap-2">
                      <Layers className="w-4 h-4 text-indigo-400" />
                      Freelancer Project Groups (Same-Type Collaboration)
                    </h2>
                    <p className="text-xs text-slate-400">
                      Freelancers working on similar project types (E-Commerce, SaaS, Portals) can create or join groups.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowGroupModal(true)}
                    className="flow-glow-btn text-white px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 self-start"
                  >
                    <Plus className="w-3.5 h-3.5" /> Create Group
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {freelancerGroups.map((g) => (
                    <div key={g.id} className="p-4 rounded-xl bg-[#0D101D] border border-white/10 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-white">{g.name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#5B4DFB]/20 text-indigo-300 font-semibold">
                          {g.projectType}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400">{g.description}</p>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[11px] text-slate-300">{g.members.length} members</span>
                        <button
                          onClick={() => {
                            joinFreelancerGroup(g.id);
                            notify(`Joined group "${g.name}"!`);
                          }}
                          className="text-xs px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold"
                        >
                          Join Group
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Team List */}
              <div className="lg:col-span-5 flow-card rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img src="/marshall-phoenix.jpg" alt="Team" className="w-8 h-8 rounded-lg object-cover" />
                    <div>
                      <h2 className="text-base font-bold text-white">Team Marshall_Phoenix</h2>
                      <p className="text-[11px] text-slate-400">JSCOE, Hadapsar • {teamMembers.length} Members</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowMemberModal(true)}
                    className="px-3 py-1.5 rounded-xl bg-[#5B4DFB] text-white text-xs font-semibold inline-flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add
                  </button>
                </div>

                <div className="space-y-3">
                  {teamMembers.map((m) => (
                    <div key={m.id} className="p-4 rounded-xl bg-[#0D101D] border border-white/10 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          style={{ backgroundColor: m.color }}
                          className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white"
                        >
                          {m.initials}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white">{m.name}</div>
                          <div className="text-xs text-slate-400">{m.role}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-bold text-indigo-300">{m.workload}% load</div>
                        <div className="text-[10px] text-emerald-400">
                          {m.completedBase + tasks.filter((t) => t.assigneeId === m.id && t.status === 'Completed').length} done
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tasks Board */}
              <div className="lg:col-span-7 flow-card rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-bold text-white">Project Deliverables &amp; Tasks ({tasks.length})</h2>
                    <p className="text-xs text-slate-400">Click any task status badge to cycle To Do → In Progress → Completed.</p>
                  </div>
                  <button
                    onClick={() => setShowTaskModal(true)}
                    className="flow-glow-btn text-white px-4 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> New Task
                  </button>
                </div>

                <div className="space-y-2.5">
                  {tasks.map((tk) => {
                    const member = getMember(tk.assigneeId);
                    const proj = projects.find((p) => p.id === tk.projectId);
                    const statusStyle =
                      tk.status === 'Completed'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/35'
                        : tk.status === 'In Progress'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/35'
                        : 'bg-slate-500/20 text-slate-300 border-slate-500/35';
                    return (
                      <div key={tk.id} className="p-3.5 rounded-xl bg-[#0D101D] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className="text-sm font-semibold text-white">{tk.title}</div>
                          <div className="text-[11px] text-slate-400">
                            {proj?.projectName || 'General'} • Assigned to <strong className="text-slate-200">{member.name}</strong> • Due {tk.dueDate}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-slate-300">
                            {tk.priority}
                          </span>
                          <button
                            onClick={() => cycleTaskStatus(tk.id)}
                            className={`text-xs px-3 py-1 rounded-full border font-semibold ${statusStyle}`}
                          >
                            {tk.status}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            </div>
          )}

          {/* ================= EARNINGS TAB ================= */}
          {activeTab === 'earnings' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flow-card rounded-2xl p-5">
                  <span className="text-xs text-slate-400">Total Contracted Value</span>
                  <div className="text-2xl font-extrabold text-white mt-1">
                    ₹{totalBudget.toLocaleString('en-IN')}
                  </div>
                </div>
                <div className="flow-card rounded-2xl p-5">
                  <span className="text-xs text-slate-400">Collected Earnings</span>
                  <div className="text-2xl font-extrabold text-emerald-400 mt-1">
                    ₹{totalEarned.toLocaleString('en-IN')}
                  </div>
                </div>
                <div className="flow-card rounded-2xl p-5">
                  <span className="text-xs text-slate-400">Pending Invoices</span>
                  <div className="text-2xl font-extrabold text-amber-400 mt-1">
                    ₹{(totalBudget - totalEarned).toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 flow-card rounded-2xl p-6 space-y-4">
                  <h3 className="text-base font-bold text-white">Budget vs. Earnings by Client</h3>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={earningsChartData}>
                        <XAxis dataKey="name" stroke="#64748B" fontSize={11} />
                        <YAxis stroke="#64748B" fontSize={11} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#131625',
                            border: '1px solid rgba(255,255,255,0.12)',
                            borderRadius: '10px',
                            fontSize: '12px',
                          }}
                        />
                        <Bar dataKey="Budget" fill="#5B4DFB" radius={[6, 6, 0, 0]} />
                        <Bar dataKey="Earned" fill="#10B981" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="lg:col-span-7 flow-card rounded-2xl p-6 space-y-4">
                  <h3 className="text-base font-bold text-white">Client Invoices &amp; Milestones</h3>
                  <div className="space-y-3">
                    {projects.map((p) => {
                      const remaining = Math.max(0, (p.budget || 0) - (p.paidAmount || 0));
                      return (
                        <div key={p.id} className="p-4 rounded-xl bg-[#0D101D] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <div className="text-sm font-bold text-white">
                              {p.projectName} <span className="text-slate-400 font-normal">• {p.clientName}</span>
                            </div>
                            <div className="text-xs text-slate-400 mt-0.5">
                              Paid: <strong className="text-emerald-400">₹{(p.paidAmount || 0).toLocaleString('en-IN')}</strong> / ₹
                              {(p.budget || 0).toLocaleString('en-IN')}
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <span
                              className={`text-[11px] px-2.5 py-1 rounded-full font-semibold ${
                                p.paymentStatus === 'Paid'
                                  ? 'bg-emerald-500/20 text-emerald-300'
                                  : p.paymentStatus === 'Partial'
                                  ? 'bg-amber-500/20 text-amber-300'
                                  : 'bg-rose-500/20 text-rose-300'
                              }`}
                            >
                              {p.paymentStatus}
                            </span>
                            {remaining > 0 && (
                              <button
                                onClick={() => {
                                  recordPayment(p.id, remaining);
                                  notify(`Marked ₹${remaining.toLocaleString('en-IN')} paid for ${p.projectName}!`);
                                }}
                                className="px-3 py-1.5 rounded-lg bg-[#5B4DFB] text-white text-xs font-semibold"
                              >
                                Mark Paid
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
    </>
  );
}
