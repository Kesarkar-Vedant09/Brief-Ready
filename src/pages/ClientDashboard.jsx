import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import {
  LayoutDashboard,
  PlusCircle,
  FolderKanban,
  LayoutGrid,
  HelpCircle,
  Search,
  Bell,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Menu,
  X,
  LogOut,
  ArrowRightLeft,
  PanelLeftClose,
  PanelLeftOpen,
  FileCheck2,
} from 'lucide-react';
import { useBrief } from '../context/BriefContext';
import { analyzeClientRequest, SAMPLE_REQUESTS } from '../engine/briefEngine';
import ModeControls from '../components/ModeControls';
import ClientOverviewTab from '../components/ClientOverviewTab';
import ClientMyProjectsTab from '../components/ClientMyProjectsTab';

export default function ClientDashboard() {
  const {
    user,
    projects,
    logout,
    loginDemo,
    submitClientNewRequest,
    submitClientResponses,
    clientDecisionOnUpdatedScope,
  } = useBrief();
  const navigate = useNavigate();

  const [activeNav, setActiveNav] = useState('dashboard'); // 'dashboard' | 'new' | 'projects' | 'templates' | 'help'
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState('');

  // Strict per-client isolation: only show projects belonging to THIS logged-in client
  const myProjects = useMemo(() => {
    const email = (user?.email || '').toLowerCase();
    if (!email) return [];
    return projects.filter((p) => (p.clientEmail || '').toLowerCase() === email);
  }, [projects, user?.email]);

  const [selectedProjId, setSelectedProjId] = useState('');
  const selectedProject = useMemo(
    () => myProjects.find((p) => p.id === selectedProjId) || myProjects[0] || null,
    [myProjects, selectedProjId]
  );

  // Client Request Builder state
  const [projectTitle, setProjectTitle] = useState('E-Commerce Brand Store');
  const [requestText, setRequestText] = useState(
    'Build a modern e-commerce website for a clothing brand. It should have product listings, a shopping cart and online payment. The website should be mobile-friendly and completed ASAP. The client will provide the logo.'
  );
  const [liveAnalysis, setLiveAnalysis] = useState(() =>
    analyzeClientRequest(
      'Build a modern e-commerce website for a clothing brand. It should have product listings, a shopping cart and online payment. The website should be mobile-friendly and completed ASAP. The client will provide the logo.'
    )
  );
  const [editingDraft, setEditingDraft] = useState(false);
  const [customDraftText, setCustomDraftText] = useState('');

  const [questionDrafts, setQuestionDrafts] = useState([]);
  const [revisionNote, setRevisionNote] = useState('');

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const handleAnalyse = () => {
    if (!requestText.trim()) return;
    const res = analyzeClientRequest(requestText);
    setLiveAnalysis(res);
    setCustomDraftText(res.draftBrief);
    notify('Your project request has been analysed with Evidence Guard!');
  };

  const handleSaveAndSend = () => {
    if (!requestText.trim()) return;
    const created = submitClientNewRequest({
      projectName: projectTitle || 'Client Project Request',
      rawRequest: requestText,
    });
    setSelectedProjId(created.id);
    setQuestionDrafts(created.clarificationQuestions || []);
    notify('Saved & sent automatically to Freelancer Incoming Requests!');
  };

  const handleDownloadPdf = (briefBody, title) => {
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    doc.setFontSize(15);
    doc.text(`BriefReady Project Brief: ${title}`, 40, 50);
    doc.setFontSize(10);
    doc.text(`Client: ${user?.name || 'Client'} (${user?.email || ''})`, 40, 68);
    const lines = doc.splitTextToSize(briefBody || '', 515);
    doc.text(lines, 40, 96);
    doc.save(`${(title || 'BriefReady').replace(/\s+/g, '_')}_Brief.pdf`);
    notify('Project Brief PDF downloaded!');
  };

  const handleBackAction = () => {
    if (activeNav !== 'dashboard') {
      setActiveNav('dashboard');
      return;
    }
    navigate(-1);
  };

  const confirmedCount = liveAnalysis?.confirmed?.length || 0;
  const unclearCount = liveAnalysis?.unclear?.length || 0;
  const missingCount = liveAnalysis?.missing?.length || 0;
  const totalChecks = Math.max(1, confirmedCount + unclearCount + missingCount);
  const analysisPct = Math.min(96, Math.round(((confirmedCount + unclearCount) / totalChecks) * 100) + 12);

  const ringData = [
    { name: 'Confirmed', value: Math.max(1, confirmedCount), color: '#10B981' },
    { name: 'Unclear', value: Math.max(1, unclearCount), color: '#F59E0B' },
    { name: 'Missing', value: Math.max(1, missingCount), color: '#EF4444' },
  ];

  const firstName = (user?.name || 'Client').split(' ')[0];

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'new', label: 'New Analysis', icon: PlusCircle },
    { id: 'projects', label: 'My Projects', icon: FolderKanban, badge: myProjects.length },
    { id: 'templates', label: 'Templates', icon: LayoutGrid },
    { id: 'help', label: 'Help & Support', icon: HelpCircle },
  ];

  const filteredMyProjects = myProjects.filter((p) =>
    p.projectName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const ctx = {
    activeNav,
    user,
    firstName,
    requestText,
    setRequestText,
    projectTitle,
    setProjectTitle,
    liveAnalysis,
    setLiveAnalysis,
    editingDraft,
    setEditingDraft,
    customDraftText,
    setCustomDraftText,
    handleAnalyse,
    handleSaveAndSend,
    handleDownloadPdf,
    confirmedCount,
    unclearCount,
    missingCount,
    analysisPct,
    ringData,
    filteredMyProjects,
    selectedProject,
    setSelectedProjId,
    questionDrafts,
    setQuestionDrafts,
    revisionNote,
    setRevisionNote,
    setActiveNav,
    submitClientResponses,
    clientDecisionOnUpdatedScope,
    notify,
  };

  const renderSidebarContent = (collapsed = false) => (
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
                <div className="text-[10px] text-slate-400 mt-1 leading-tight truncate">
                  Understand. Challenge. Decide.
                </div>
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

        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                title={collapsed ? item.label : undefined}
                onClick={() => {
                  setActiveNav(item.id);
                  setMobileMenuOpen(false);
                  if (item.id === 'projects' && selectedProject) {
                    setQuestionDrafts(selectedProject.clarificationQuestions || []);
                  }
                }}
                className={`w-full flex items-center ${
                  collapsed ? 'justify-center px-2' : 'justify-between px-3.5'
                } py-2.5 rounded-xl text-xs font-semibold transition-all relative ${
                  active ? 'flow-pill-active' : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </span>
                {item.badge > 0 && (
                  <span
                    className={`${
                      collapsed ? 'absolute -top-1 -right-1' : ''
                    } px-1.5 py-0.5 rounded-full bg-[#5B4DFB]/30 text-indigo-200 text-[10px] font-bold`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3">
        {!collapsed && (
          <div className="rounded-2xl p-4 bg-gradient-to-br from-[#5B4DFB]/25 via-[#181C32] to-[#121526] border border-[#5B4DFB]/35 space-y-2.5">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <p className="text-xs font-semibold text-white leading-snug">
              Turn unclear requests into clear project plans.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveNav('new');
                setMobileMenuOpen(false);
              }}
              className="w-full flow-glow-btn text-white py-2 rounded-xl text-xs font-semibold"
            >
              New Request →
            </button>
          </div>
        )}

        <div
          className={`p-2 rounded-xl bg-[#0D101D] border border-white/10 flex items-center ${
            collapsed ? 'justify-center' : 'justify-between'
          } gap-2`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-full bg-[#5B4DFB] flex items-center justify-center text-xs font-bold text-white shrink-0">
              {(user?.name || 'CL').slice(0, 2).toUpperCase()}
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <div className="text-xs font-bold text-white truncate">{user?.name || 'Client User'}</div>
                <div className="text-[10px] text-emerald-400">Client</div>
              </div>
            )}
          </div>
          {!collapsed && (
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/');
              }}
              title="Log out"
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flow-bg flex">
      {/* Desktop Left Sidebar (Expandable & Minimizable) */}
      <aside
        className={`hidden lg:block ${
          sidebarCollapsed ? 'w-20' : 'w-60'
        } transition-all duration-200 border-r border-white/10 bg-[#0B0E1A] shrink-0`}
      >
        <div className="sticky top-0 h-screen">{renderSidebarContent(sidebarCollapsed)}</div>
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-64 bg-[#0B0E1A] border-r border-white/10 h-full overflow-y-auto">
            <div className="flex items-center justify-between px-4 pt-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Menu</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderSidebarContent(false)}
          </div>
          <div className="flex-1 bg-black/60" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B0D17]/90 backdrop-blur-xl px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 shrink-0"
                aria-label="Open sidebar"
              >
                <Menu className="w-4 h-4" />
              </button>

              {activeNav !== 'dashboard' && (
                <button
                  type="button"
                  onClick={handleBackAction}
                  className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5 shrink-0"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back
                </button>
              )}

              <div className="relative flex-1 max-w-md hidden sm:block">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search projects..."
                  className="w-full pl-9 pr-4 py-1.5 rounded-full bg-[#131625] border border-white/10 text-xs text-white placeholder-slate-500 outline-none focus:border-[#5B4DFB]"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <ModeControls compact />

              <button
                type="button"
                onClick={() => {
                  loginDemo('freelancer');
                  navigate('/freelancer/dashboard');
                }}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#5B4DFB]/20 hover:bg-[#5B4DFB]/30 border border-[#5B4DFB]/40 text-indigo-200 text-xs font-semibold"
              >
                <ArrowRightLeft className="w-3.5 h-3.5" />
                Freelancer View
              </button>

              <button
                type="button"
                onClick={() => setActiveNav('projects')}
                className="relative p-2 rounded-full bg-[#131625] border border-white/10 text-slate-300 hover:text-white"
              >
                <Bell className="w-4 h-4" />
                {myProjects.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-[10px] font-bold text-white flex items-center justify-center">
                    {myProjects.length}
                  </span>
                )}
              </button>
            </div>
          </div>
        </header>

        {toast && (
          <div className="mx-4 sm:mx-6 mt-4 px-4 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            {toast}
          </div>
        )}

        <main className="p-4 sm:p-6 space-y-6 flex-1">
          <ClientOverviewTab ctx={ctx} />
          <ClientMyProjectsTab ctx={ctx} />

          {/* ================= TEMPLATES TAB ================= */}
          {activeNav === 'templates' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold text-white">Ready-to-Use Request Templates</h2>
                  <p className="text-xs text-slate-400">
                    Load a structured sample project brief into the analyzer in one click.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveNav('dashboard')}
                  className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {SAMPLE_REQUESTS.map((tpl) => (
                  <div key={tpl.id} className="flow-card flow-card-hover rounded-2xl p-5 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold">
                        <FileCheck2 className="w-4 h-4" />
                        {tpl.title}
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">&ldquo;{tpl.text}&rdquo;</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setProjectTitle(tpl.projectName);
                        setRequestText(tpl.text);
                        const analyzed = analyzeClientRequest(tpl.text);
                        setLiveAnalysis(analyzed);
                        setCustomDraftText(analyzed.draftBrief);
                        setActiveNav('dashboard');
                        notify(`Loaded template "${tpl.title}"!`);
                      }}
                      className="w-full flow-glow-btn text-white py-2.5 rounded-xl text-xs font-semibold"
                    >
                      Use This Template →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= HELP TAB ================= */}
          {activeNav === 'help' && (
            <div className="flow-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-white">How Client Scoping Works</h2>
                <button
                  type="button"
                  onClick={() => setActiveNav('dashboard')}
                  className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                1. Paste your project idea in <strong>Your Project Request</strong> and click <strong>Analyse Request</strong>.<br />
                2. Review what BriefReady marked as Confirmed, Unclear, and Missing—nothing is ever guessed.<br />
                3. Click <strong>Save &amp; Send to Freelancer</strong> so your request appears in the Freelancer workspace automatically.<br />
                4. When the freelancer replies, review questions in <strong>My Projects</strong> and confirm final scope.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
