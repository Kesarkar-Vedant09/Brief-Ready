import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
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
import { jsPDF } from 'jspdf';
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
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { useBrief } from '../context/BriefContext';
import { SAMPLE_REQUESTS, buildDraftBriefText } from '../engine/briefEngine';
import ModeControls from '../components/ModeControls';
import FreelancerOverviewTab from '../components/FreelancerOverviewTab';
import FreelancerManageTabs from '../components/FreelancerManageTabs';
import FreelancerScopeTabs from '../components/FreelancerScopeTabs';
import FreelancerModals from '../components/FreelancerModals';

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

export default function FreelancerDashboard() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'overview';
  const [activeTab, setActiveTab] = useState(initialTab);
  const [trendRange, setTrendRange] = useState('weekly');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewModal, setShowNewModal] = useState(false);
  const [showMemberModal, setShowMemberModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showGroupModal, setShowGroupModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState('');

  const {
    user,
    projects,
    teamMembers,
    freelancerGroups,
    tasks,
    logout,
    loginDemo,
    createProject,
    updateProject,
    reanalyzeProject,
    shareWithClient,
    applyClientResponsesToBrief,
    addTeamMember,
    addFreelancerGroup,
    joinFreelancerGroup,
    addTask,
    cycleTaskStatus,
    recordPayment,
    resetDemoData,
  } = useBrief();

  const navigate = useNavigate();

  const [selectedId, setSelectedId] = useState(projects[0]?.id || '');
  const activeProject = useMemo(
    () => projects.find((p) => p.id === selectedId) || projects[0],
    [projects, selectedId]
  );

  const [requestDraft, setRequestDraft] = useState(activeProject?.originalQuote || '');
  const selectProject = (proj) => {
    setSelectedId(proj.id);
    setRequestDraft(proj.originalQuote || '');
  };

  // Modal forms
  const [newForm, setNewForm] = useState({
    projectName: '',
    clientName: '',
    clientCompany: '',
    clientEmail: '',
    clientPhone: '',
    budget: 50000,
    deadline: '2026-12-28',
    priority: 'High Priority',
    assignedMemberId: 'tm-1',
    rawRequest: '',
  });
  const [memberForm, setMemberForm] = useState({ name: '', role: '' });
  const [groupForm, setGroupForm] = useState({ name: '', projectType: '', description: '' });
  const [taskForm, setTaskForm] = useState({
    title: '',
    projectId: projects[0]?.id || '',
    assigneeId: 'tm-1',
    priority: 'High Priority',
    dueDate: '2026-12-26',
  });

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const handleCreateProject = (e) => {
    e.preventDefault();
    const created = createProject(newForm);
    setSelectedId(created.id);
    setRequestDraft(created.originalQuote);
    setNewForm({
      projectName: '',
      clientName: '',
      clientCompany: '',
      clientEmail: '',
      clientPhone: '',
      budget: 50000,
      deadline: '2026-12-28',
      priority: 'High Priority',
      assignedMemberId: 'tm-1',
      rawRequest: '',
    });
    setShowNewModal(false);
    switchTab('analyzer');
    notify(`Added client "${created.clientName}" and analyzed scope request.`);
  };

  const handleCopyBrief = async () => {
    const text = activeProject?.draftBrief || buildDraftBriefText(activeProject);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      notify('Draft brief copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      notify('Select and copy the brief text manually.');
    }
  };

  const handleExportPdf = () => {
    if (!activeProject) return;
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    doc.setFontSize(16);
    doc.text(`BriefReady (Marshall_Phoenix) Scope: ${activeProject.projectName}`, 40, 50);
    doc.setFontSize(10);
    doc.text(
      `Client: ${activeProject.clientName} (${activeProject.clientCompany || ''}) | Budget: INR ${activeProject.budget || 0}`,
      40,
      70
    );
    doc.text(`Share Code: ${activeProject.shareCode} | Status: ${activeProject.status}`, 40, 86);
    const briefLines = doc.splitTextToSize(
      activeProject.draftBrief || buildDraftBriefText(activeProject),
      515
    );
    doc.text(briefLines, 40, 114);
    doc.save(`${activeProject.projectName.replace(/\s+/g, '_')}_BriefReady.pdf`);
    notify('PDF report downloaded!');
  };

  // Aggregated metrics (FlowAI KPI cards + tasks + earnings)
  const completedTasksCount = tasks.filter((t) => t.status === 'Completed').length + 124;
  const inProgressTasksCount = tasks.filter((t) => t.status === 'In Progress').length + 29;
  const todoTasksCount = tasks.filter((t) => t.status === 'To Do').length;
  const upcomingDeadlinesCount = projects.filter((p) => p.status !== 'FINALIZED').length;
  const totalBudget = projects.reduce((s, p) => s + (Number(p.budget) || 0), 0);
  const totalEarned = projects.reduce((s, p) => s + (Number(p.paidAmount) || 0), 0);
  const respondedCount = projects.filter((p) => p.status === 'CLIENT_RESPONDED').length;

  const filteredProjects = projects.filter(
    (p) =>
      p.projectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.clientCompany || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const trendData =
    trendRange === 'weekly'
      ? [
          { label: 'Mon', completed: 21, created: 24 },
          { label: 'Tue', completed: 22, created: 35 },
          { label: 'Wed', completed: 19, created: 26 },
          { label: 'Thu', completed: 28, created: 22 },
          { label: 'Fri', completed: 42, created: 31 },
          { label: 'Sat', completed: 33, created: 29 },
          { label: 'Sun', completed: 25, created: 21 },
        ]
      : [
          { label: 'Wk 1', completed: 82, created: 94 },
          { label: 'Wk 2', completed: 96, created: 105 },
          { label: 'Wk 3', completed: 112, created: 118 },
          { label: 'Wk 4', completed: 128, created: 132 },
        ];

  const taskDistData = [
    { name: 'Done', value: 50, color: '#5B4DFB' },
    { name: 'In Progress', value: 30, color: '#818CF8' },
    { name: 'To Do', value: 20, color: '#312E81' },
  ];

  const earningsChartData = projects.map((p) => ({
    name: p.clientName.split(' ')[0],
    Budget: p.budget || 0,
    Earned: p.paidAmount || 0,
  }));

  const navTabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'clients', label: 'Clients & Requests', icon: Users },
    { id: 'team', label: 'Team & Tasks', icon: CheckSquare },
    { id: 'earnings', label: 'Earnings', icon: IndianRupee },
    { id: 'analyzer', label: 'Analyze & Scope', icon: GitBranch },
    { id: 'simulator', label: 'Impact Simulator', icon: Calculator },
    { id: 'matrix', label: 'Matrix & Ledger', icon: BookOpen },
    { id: 'brief', label: 'Brief Pack', icon: FileText },
    { id: 'responses', label: 'Client Responses', icon: MessageSquare, badge: respondedCount },
  ];

  const getMember = (id) => teamMembers.find((m) => m.id === id) || teamMembers[0];

  const ctx = {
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
  };

  const renderSidebarInner = (collapsed = false) => (
    <div className="flex flex-col justify-between h-full p-3.5">
      <div className="space-y-5">
        <div className={`flex ${collapsed ? 'flex-col items-center gap-2.5' : 'items-center justify-between gap-2'}`}>
          <Link to="/" className="flex items-center gap-2.5 px-1 min-w-0">
            <img
              src="/marshall-phoenix.jpg"
              alt="BriefReady"
              className="w-9 h-9 rounded-xl object-cover border border-amber-400/50 shrink-0"
            />
            {!collapsed && (
              <div className="min-w-0">
                <div className="text-base font-extrabold text-white leading-none truncate">BriefReady</div>
                <div className="text-[10px] text-slate-400 mt-1 truncate">Freelancer Workspace</div>
              </div>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setSidebarCollapsed((c) => !c)}
            title={collapsed ? 'Expand sidebar' : 'Minimize sidebar'}
            className="hidden lg:inline-flex p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white shrink-0"
          >
            {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </button>
        </div>

        <nav className="space-y-1">
          {navTabs.map((t) => {
            const Icon = t.icon;
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                title={collapsed ? t.label : undefined}
                onClick={() => {
                  switchTab(t.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center ${
                  collapsed ? 'justify-center px-2' : 'justify-between px-3'
                } py-2.5 rounded-xl text-xs font-semibold transition-all relative ${
                  isActive ? 'flow-pill-active' : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" />
                  {!collapsed && <span className="truncate">{t.label}</span>}
                </span>
                {t.badge > 0 && (
                  <span
                    className={`${
                      collapsed ? 'absolute -top-1 -right-1' : ''
                    } px-1.5 py-0.2 rounded-full bg-amber-400 text-black text-[10px] font-bold`}
                  >
                    {t.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2.5">
        <button
          onClick={() => {
            loginDemo('client');
            navigate('/client/dashboard');
          }}
          title="Switch to Client Portal"
          className="w-full py-2.5 px-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-xs font-semibold flex items-center justify-center gap-2"
        >
          <ArrowRightLeft className="w-3.5 h-3.5 shrink-0" />
          {!collapsed && <span>Switch to Client Portal</span>}
        </button>

        <button
          onClick={() => {
            logout();
            navigate('/');
          }}
          title="Log Out"
          className="w-full py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-rose-400 text-xs font-semibold flex items-center justify-center gap-2"
        >
          <LogOut className="w-3.5 h-3.5 shrink-0" />
          {!collapsed && <span>Log Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flow-bg flex">
      {/* Desktop Collapsible Sidebar (Open & Minimize) */}
      <aside
        className={`hidden lg:block ${
          sidebarCollapsed ? 'w-20' : 'w-56'
        } transition-all duration-200 border-r border-white/10 bg-[#0A0C16] shrink-0`}
      >
        <div className="sticky top-0 h-screen overflow-y-auto">
          {renderSidebarInner(sidebarCollapsed)}
        </div>
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-64 bg-[#0A0C16] border-r border-white/10 h-full overflow-y-auto">
            <div className="flex items-center justify-between px-4 pt-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Menu</span>
              <button onClick={() => setMobileMenuOpen(false)} className="p-1.5 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderSidebarInner(false)}
          </div>
          <div className="flex-1 bg-black/60" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top FlowAI-style Bar */}
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B0D17]/90 backdrop-blur-xl px-4 sm:px-6 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-200"
                aria-label="Open sidebar"
              >
                <Menu className="w-4 h-4" />
              </button>

              {activeTab !== 'overview' && (
                <button
                  onClick={() => switchTab('overview')}
                  className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back
                </button>
              )}
            </div>

            {/* Pill Tab Bar */}
            <div className="hidden xl:flex items-center gap-1 p-1 rounded-full bg-[#131625] border border-white/10 overflow-x-auto max-w-full">
              {navTabs.slice(0, 6).map((t) => (
                <button
                  key={t.id}
                  onClick={() => switchTab(t.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    activeTab === t.id ? 'flow-pill-active' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Right Controls: Team avatars + Bell + ModeControls + Profile + New Client/Project */}
            <div className="flex items-center gap-2.5 ml-auto">
              {/* Team Avatar Stack (like FlowAI top bar) */}
              <div className="hidden xl:flex items-center -space-x-2 mr-1">
                {teamMembers.slice(0, 4).map((m) => (
                  <div
                    key={m.id}
                    title={`${m.name} (${m.role})`}
                    style={{ backgroundColor: m.color }}
                    className="w-7 h-7 rounded-full border-2 border-[#0B0D17] flex items-center justify-center text-[10px] font-bold text-white"
                  >
                    {m.initials}
                  </div>
                ))}
              </div>

              <ModeControls compact />

              <button
                onClick={() => switchTab('responses')}
                title="Client responses"
                className="relative p-2 rounded-full bg-[#131625] border border-white/10 text-slate-300 hover:text-white"
              >
                <Bell className="w-4 h-4" />
                {respondedCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-[10px] font-bold text-white flex items-center justify-center">
                    {respondedCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => {
                  loginDemo('client');
                  navigate('/client/dashboard');
                }}
                className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-semibold"
              >
                <ArrowRightLeft className="w-3.5 h-3.5" />
                Client View
              </button>

              <button
                onClick={() => setShowNewModal(true)}
                className="flow-glow-btn text-white px-4 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                New Client Request
              </button>

              <div className="hidden 2xl:flex items-center gap-2 pl-2 border-l border-white/10">
                <img
                  src="/marshall-phoenix.jpg"
                  alt="Marshall_Phoenix"
                  className="w-8 h-8 rounded-full object-cover border border-amber-400/60"
                />
                <div className="leading-tight">
                  <div className="text-xs font-semibold text-white">{user?.name || 'Vedant D. Kesarkar'}</div>
                  <div className="text-[10px] text-amber-400 font-semibold">Marshall_Phoenix</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Subheader Context Bar */}
        <div className="px-4 sm:px-6 pt-5 pb-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              Track performance, client requests, deadlines &amp; earnings
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Team <strong className="text-amber-400">Marshall_Phoenix</strong> • Active Client:{' '}
              <span className="text-indigo-300 font-semibold">{activeProject?.clientName}</span> (
              {activeProject?.projectName})
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search client or project..."
                className="pl-8 pr-3 py-1.5 rounded-xl bg-[#131625] border border-white/10 text-xs text-white placeholder-slate-500 focus:border-[#5B4DFB] outline-none w-48"
              />
            </div>

            <select
              value={activeProject?.id || ''}
              onChange={(e) => {
                const p = projects.find((x) => x.id === e.target.value);
                if (p) selectProject(p);
              }}
              className="px-3 py-1.5 rounded-xl bg-[#131625] border border-white/10 text-xs font-medium text-white outline-none focus:border-[#5B4DFB]"
            >
              {filteredProjects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.clientName} — {p.projectName}
                </option>
              ))}
            </select>

            <button
              onClick={handleExportPdf}
              className="px-3 py-1.5 rounded-xl bg-[#131625] border border-white/10 text-xs font-semibold text-slate-200 hover:text-white inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-indigo-400" />
              Export Report
            </button>

            <button
              onClick={() => {
                resetDemoData();
                notify('Demo projects, clients, team, and tasks reset.');
              }}
              title="Reset demo data"
              className="p-1.5 rounded-xl bg-[#131625] border border-white/10 text-slate-400 hover:text-white"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Toast */}
        {toast && (
          <div className="mx-4 sm:mx-6 mb-3 px-4 py-2.5 rounded-xl bg-[#5B4DFB]/20 border border-[#5B4DFB]/45 text-indigo-200 text-xs font-medium flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            {toast}
          </div>
        )}

        <main className="px-4 sm:px-6 pb-12 space-y-6">
          {/* ================= OVERVIEW TAB (Matches Uploaded FlowAI Image 1) ================= */}
          <FreelancerOverviewTab ctx={ctx} />
          <FreelancerManageTabs ctx={ctx} />
          <FreelancerScopeTabs ctx={ctx} />
        </main>
      </div>
      <FreelancerModals ctx={ctx} />
    </div>
  );
}
