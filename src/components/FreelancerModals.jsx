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

export default function FreelancerModals({ ctx }) {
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
      {/* Add Client & Project Request Modal */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="flow-card rounded-3xl w-full max-w-xl p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Add New Client &amp; Scope Request</h2>
              <button onClick={() => setShowNewModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateProject} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Project Name *</label>
                  <input
                    type="text"
                    required
                    value={newForm.projectName}
                    onChange={(e) => setNewForm({ ...newForm, projectName: e.target.value })}
                    placeholder="e.g. Horizon Realty Portal"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white outline-none focus:border-[#5B4DFB]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Client Name *</label>
                  <input
                    type="text"
                    required
                    value={newForm.clientName}
                    onChange={(e) => setNewForm({ ...newForm, clientName: e.target.value })}
                    placeholder="e.g. Aarav Mehta"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white outline-none focus:border-[#5B4DFB]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Company / Organization</label>
                  <input
                    type="text"
                    value={newForm.clientCompany}
                    onChange={(e) => setNewForm({ ...newForm, clientCompany: e.target.value })}
                    placeholder="e.g. Horizon Pvt Ltd"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white outline-none focus:border-[#5B4DFB]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Client Email</label>
                  <input
                    type="email"
                    value={newForm.clientEmail}
                    onChange={(e) => setNewForm({ ...newForm, clientEmail: e.target.value })}
                    placeholder="client@company.com"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white outline-none focus:border-[#5B4DFB]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={newForm.clientPhone}
                    onChange={(e) => setNewForm({ ...newForm, clientPhone: e.target.value })}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white outline-none focus:border-[#5B4DFB]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Estimated Budget (₹)</label>
                  <input
                    type="number"
                    value={newForm.budget}
                    onChange={(e) => setNewForm({ ...newForm, budget: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white outline-none focus:border-[#5B4DFB]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Target Deadline</label>
                  <input
                    type="date"
                    value={newForm.deadline}
                    onChange={(e) => setNewForm({ ...newForm, deadline: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white outline-none focus:border-[#5B4DFB]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Assign Team Lead</label>
                  <select
                    value={newForm.assignedMemberId}
                    onChange={(e) => setNewForm({ ...newForm, assignedMemberId: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white outline-none"
                  >
                    {teamMembers.map((m) => (
                      <option key={m.id} value={m.id}>{m.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Paste Original Client Request *
                </label>
                <textarea
                  rows={4}
                  required
                  value={newForm.rawRequest}
                  onChange={(e) => setNewForm({ ...newForm, rawRequest: e.target.value })}
                  placeholder="Paste the exact chat/email message from the client..."
                  className="w-full p-3.5 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white outline-none focus:border-[#5B4DFB]"
                />
              </div>

              <button type="submit" className="w-full flow-glow-btn text-white py-3 rounded-xl font-semibold text-sm">
                Save Client &amp; Analyse Request
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Add Team Member Modal */}
      {showMemberModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="flow-card rounded-2xl w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Add Marshall_Phoenix Team Member</h3>
              <button onClick={() => setShowMemberModal(false)} className="text-slate-400 hover:text-white"><X className="w-4 h-4" /></button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                addTeamMember(memberForm);
                setMemberForm({ name: '', role: '' });
                setShowMemberModal(false);
                notify('Team member added!');
              }}
              className="space-y-3"
            >
              <input
                type="text"
                required
                placeholder="Member Full Name"
                value={memberForm.name}
                onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white outline-none"
              />
              <input
                type="text"
                required
                placeholder="Role (e.g. Frontend Developer)"
                value={memberForm.role}
                onChange={(e) => setMemberForm({ ...memberForm, role: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white outline-none"
              />
              <button type="submit" className="w-full flow-glow-btn text-white py-2.5 rounded-xl text-sm font-semibold">
                Add Member
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Create Freelancer Group Modal */}
      {showGroupModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="flow-card rounded-2xl w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Create Same-Type Freelancer Group</h3>
              <button onClick={() => setShowGroupModal(false)} className="text-slate-400 hover:text-white"><X className="w-4 h-4" /></button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                addFreelancerGroup(groupForm);
                setGroupForm({ name: '', projectType: '', description: '' });
                setShowGroupModal(false);
                notify('Freelancer group created!');
              }}
              className="space-y-3"
            >
              <input
                type="text"
                required
                placeholder="Group Name (e.g. Healthcare Web Builders)"
                value={groupForm.name}
                onChange={(e) => setGroupForm({ ...groupForm, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white outline-none"
              />
              <input
                type="text"
                required
                placeholder="Project Type (e.g. Booking & Appointment Sites)"
                value={groupForm.projectType}
                onChange={(e) => setGroupForm({ ...groupForm, projectType: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white outline-none"
              />
              <textarea
                rows={2}
                placeholder="Group focus or shared scope templates..."
                value={groupForm.description}
                onChange={(e) => setGroupForm({ ...groupForm, description: e.target.value })}
                className="w-full p-3 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white outline-none"
              />
              <button type="submit" className="w-full flow-glow-btn text-white py-2.5 rounded-xl text-sm font-semibold">
                Create Group
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Add Task Modal */}
      {showTaskModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="flow-card rounded-2xl w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Add Project Task</h3>
              <button onClick={() => setShowTaskModal(false)} className="text-slate-400 hover:text-white"><X className="w-4 h-4" /></button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                addTask(taskForm);
                setTaskForm({ ...taskForm, title: '' });
                setShowTaskModal(false);
                notify('New task added!');
              }}
              className="space-y-3"
            >
              <input
                type="text"
                required
                placeholder="Task title (e.g. Verify payment gateway selection)"
                value={taskForm.title}
                onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white outline-none"
              />
              <select
                value={taskForm.projectId}
                onChange={(e) => setTaskForm({ ...taskForm, projectId: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white outline-none"
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>{p.projectName}</option>
                ))}
              </select>
              <select
                value={taskForm.assigneeId}
                onChange={(e) => setTaskForm({ ...taskForm, assigneeId: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white outline-none"
              >
                {teamMembers.map((m) => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={taskForm.priority}
                  onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })}
                  className="px-3 py-2 rounded-xl bg-[#0D101D] border border-white/10 text-xs text-white outline-none"
                >
                  <option value="At Risk">At Risk</option>
                  <option value="High Priority">High Priority</option>
                  <option value="Medium Priority">Medium Priority</option>
                  <option value="Low Priority">Low Priority</option>
                </select>
                <input
                  type="date"
                  value={taskForm.dueDate}
                  onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
                  className="px-3 py-2 rounded-xl bg-[#0D101D] border border-white/10 text-xs text-white outline-none"
                />
              </div>
              <button type="submit" className="w-full flow-glow-btn text-white py-2.5 rounded-xl text-sm font-semibold">
                Create Task
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
