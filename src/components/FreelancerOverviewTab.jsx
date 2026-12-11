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

export default function FreelancerOverviewTab({ ctx }) {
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
          {activeTab === 'overview' && (
            <>
              {/* Top 4 KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="flow-card rounded-2xl p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2.5 rounded-xl bg-[#5B4DFB]/20 text-indigo-400">
                      <CheckSquare className="w-4 h-4" />
                    </div>
                    <span className="text-xs text-slate-400 font-medium">Tasks Completed</span>
                  </div>
                  <div className="text-2xl font-extrabold text-white">{completedTasksCount} Tasks</div>
                  <div className="text-[11px] text-emerald-400 mt-1">↗ +12% from last week</div>
                </div>

                <div className="flow-card rounded-2xl p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400">
                      <Clock className="w-4 h-4" />
                    </div>
                    <span className="text-xs text-slate-400 font-medium">In Progress</span>
                  </div>
                  <div className="text-2xl font-extrabold text-white">{inProgressTasksCount}</div>
                  <div className="text-[11px] text-amber-400 mt-1">{todoTasksCount} queued in To-Do</div>
                </div>

                <div className="flow-card rounded-2xl p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2.5 rounded-xl bg-rose-500/20 text-rose-400">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <span className="text-xs text-slate-400 font-medium">Upcoming Deadlines</span>
                  </div>
                  <div className="text-2xl font-extrabold text-white">{upcomingDeadlinesCount} Projects</div>
                  <div className="text-[11px] text-rose-400 mt-1">1 marked At Risk</div>
                </div>

                <div className="flow-card rounded-2xl p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400">
                      <IndianRupee className="w-4 h-4" />
                    </div>
                    <span className="text-xs text-slate-400 font-medium">Earnings Collected</span>
                  </div>
                  <div className="text-2xl font-extrabold text-white">
                    ₹{totalEarned.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[11px] text-emerald-400 mt-1">
                    of ₹{totalBudget.toLocaleString('en-IN')} contracted
                  </div>
                </div>
              </div>

              {/* Middle Grid: Task Completion Trend + Task Distribution Donut + Workload Distribution */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Task Completion Trend */}
                <div className="lg:col-span-5 flow-card rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-white">Task Completion Trend</h3>
                      <p className="text-xs text-slate-400">Completed vs. Newly Scoped Tasks</p>
                    </div>
                    <div className="inline-flex p-0.5 rounded-full bg-[#0D101D] border border-white/10 text-[11px]">
                      <button
                        onClick={() => setTrendRange('weekly')}
                        className={`px-3 py-1 rounded-full font-semibold ${
                          trendRange === 'weekly' ? 'flow-pill-active' : 'text-slate-400'
                        }`}
                      >
                        Weekly
                      </button>
                      <button
                        onClick={() => setTrendRange('monthly')}
                        className={`px-3 py-1 rounded-full font-semibold ${
                          trendRange === 'monthly' ? 'flow-pill-active' : 'text-slate-400'
                        }`}
                      >
                        Monthly
                      </button>
                    </div>
                  </div>

                  {/* Date strip like FlowAI */}
                  <div className="grid grid-cols-7 gap-1.5">
                    {['04', '05', '06', '07', '08', '09', '10'].map((d, i) => (
                      <div
                        key={d}
                        className={`py-1.5 rounded-xl text-center border text-[10px] ${
                          i === 6
                            ? 'bg-[#5B4DFB] border-[#5B4DFB] text-white font-bold'
                            : 'bg-[#0D101D] border-white/10 text-slate-400'
                        }`}
                      >
                        <div>Dec</div>
                        <div className="text-xs font-bold">{d}</div>
                      </div>
                    ))}
                  </div>

                  <div className="h-44 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={trendData}>
                        <defs>
                          <linearGradient id="flowGrad1" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#5B4DFB" stopOpacity={0.5} />
                            <stop offset="95%" stopColor="#5B4DFB" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="label" stroke="#64748B" fontSize={11} />
                        <YAxis stroke="#64748B" fontSize={11} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#131625',
                            border: '1px solid rgba(255,255,255,0.12)',
                            borderRadius: '10px',
                            fontSize: '12px',
                          }}
                        />
                        <Area type="monotone" dataKey="completed" stroke="#5B4DFB" strokeWidth={2.5} fill="url(#flowGrad1)" />
                        <Area type="monotone" dataKey="created" stroke="#38BDF8" strokeWidth={1.8} fill="transparent" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  <ul className="text-[11px] text-slate-400 space-y-1">
                    <li>• Productivity peaked on Friday with 42 deliverables verified</li>
                    <li>• Evidence Guard blocked 5 unconfirmed scope guesses this week</li>
                  </ul>
                </div>

                {/* Task Distribution Donut */}
                <div className="lg:col-span-3 flow-card rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-white">Task Distribution</h3>
                    <p className="text-xs text-slate-400">Across {tasks.length} tracked sprint items</p>
                  </div>
                  <div className="h-44 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={taskDistData} innerRadius={48} outerRadius={70} paddingAngle={4} dataKey="value">
                          {taskDistData.map((e, i) => (
                            <Cell key={i} fill={e.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#131625',
                            border: '1px solid rgba(255,255,255,0.12)',
                            borderRadius: '10px',
                            fontSize: '12px',
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-2 text-xs">
                    {taskDistData.map((d) => (
                      <div key={d.name} className="flex items-center justify-between">
                        <span className="flex items-center gap-2 text-slate-300">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                          {d.name}:
                        </span>
                        <span className="font-bold text-white">{d.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Workload Distribution (Team Marshall_Phoenix) */}
                <div className="lg:col-span-4 flow-card rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-white">Workload Distribution</h3>
                    <button
                      onClick={() => switchTab('team')}
                      className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold"
                    >
                      Manage Team →
                    </button>
                  </div>
                  <div className="space-y-4">
                    {teamMembers.map((m) => (
                      <div key={m.id} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-slate-200">{m.name}</span>
                          <span className="font-bold text-white">{m.workload}%</span>
                        </div>
                        <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#5B4DFB] to-[#7C69EF]"
                            style={{ width: `${m.workload}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom FlowAI Grid: Team Performance + Insight/Recommendations + Upcoming Deadlines */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Team Performance */}
                <div className="lg:col-span-4 flow-card rounded-2xl p-6 space-y-4">
                  <h3 className="text-base font-bold text-white">Team Performance (Marshall_Phoenix)</h3>
                  <div className="space-y-3.5">
                    {teamMembers.map((m) => {
                      const doneForMember = m.completedBase + tasks.filter((t) => t.assigneeId === m.id && t.status === 'Completed').length;
                      const pct = Math.min(98, Math.round((doneForMember / 34) * 100));
                      return (
                        <div key={m.id} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2">
                              <span
                                style={{ backgroundColor: m.color }}
                                className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                              >
                                {m.initials}
                              </span>
                              <div>
                                <div className="font-semibold text-white">{m.name}</div>
                                <div className="text-[10px] text-slate-400">{m.role}</div>
                              </div>
                            </div>
                            <span className="text-[11px] text-slate-300 font-semibold">
                              {doneForMember} tasks completed
                            </span>
                          </div>
                          <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#5B4DFB] to-[#7C69EF]"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Rule Engine Insight & Recommendations */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="flow-card rounded-2xl p-5 space-y-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-white">
                      <Sparkles className="w-4 h-4 text-indigo-400" />
                      Evidence Guard Insight
                    </div>
                    <div className="p-4 rounded-xl bg-gradient-to-r from-[#5B4DFB]/30 to-[#7C69EF]/15 border border-[#5B4DFB]/40 space-y-2">
                      <div className="text-xs font-bold text-white">Risk Detected: Unanswered Client Questions</div>
                      <p className="text-[11px] text-indigo-200">
                        UrbanCraft Online Store needs payment gateway confirmation before checkout coding begins.
                      </p>
                      <button
                        onClick={() => switchTab('analyzer')}
                        className="w-full py-2 rounded-lg bg-[#5B4DFB] text-white text-xs font-semibold"
                      >
                        Inspect Scope Map
                      </button>
                    </div>
                  </div>

                  <div className="flow-card rounded-2xl p-5 space-y-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-white">
                      <TrendingUp className="w-4 h-4 text-emerald-400" />
                      Client Request Snapshot
                    </div>
                    <div className="space-y-2">
                      {projects.slice(0, 2).map((p) => (
                        <div key={p.id} className="p-3 rounded-xl bg-[#0D101D] border border-white/10 flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-white truncate">{p.clientName}</div>
                            <div className="text-[11px] text-slate-400 truncate">{p.projectName}</div>
                          </div>
                          <button
                            onClick={() => {
                              selectProject(p);
                              switchTab('analyzer');
                            }}
                            className="text-[11px] px-2.5 py-1 rounded-lg bg-[#5B4DFB]/20 text-indigo-300 font-semibold shrink-0"
                          >
                            Open
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Upcoming Deadlines (matches FlowAI bottom-right card) */}
                <div className="lg:col-span-4 flow-card rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-indigo-400" />
                      Upcoming Deadlines
                    </h3>
                    <button
                      onClick={() => switchTab('clients')}
                      className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold"
                    >
                      View All →
                    </button>
                  </div>

                  <div className="space-y-3">
                    {projects.map((p) => {
                      const member = getMember(p.assignedMemberId);
                      const dt = new Date(p.deadline || '2026-12-20');
                      const mon = dt.toLocaleString('en-US', { month: 'short' });
                      const day = String(dt.getDate()).padStart(2, '0');
                      const pDot = PRIORITY_DOTS[p.priority] || PRIORITY_DOTS['Medium Priority'];
                      return (
                        <button
                          key={p.id}
                          onClick={() => {
                            selectProject(p);
                            switchTab('analyzer');
                          }}
                          className="w-full text-left p-3 rounded-xl bg-[#0D101D] hover:bg-[#161A2D] border border-white/10 flex items-center justify-between gap-3 transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-11 h-11 rounded-xl bg-[#5B4DFB]/20 border border-[#5B4DFB]/35 flex flex-col items-center justify-center shrink-0">
                              <span className="text-[9px] uppercase text-indigo-300 font-bold">{mon}</span>
                              <span className="text-sm font-extrabold text-white leading-none">{day}</span>
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-white truncate">{p.projectName}</div>
                              <div className="flex items-center gap-1.5 mt-0.5">
                                <span className={`w-2 h-2 rounded-full ${pDot.split(' ')[0]}`} />
                                <span className={`text-[10px] font-semibold ${pDot.split(' ')[1]}`}>
                                  {p.priority}
                                </span>
                                <span className="text-[10px] text-slate-500">• {p.clientName}</span>
                              </div>
                            </div>
                          </div>

                          <div
                            style={{ backgroundColor: member.color }}
                            title={member.name}
                            className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                          >
                            {member.initials}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </>
          )}
    </>
  );
}
