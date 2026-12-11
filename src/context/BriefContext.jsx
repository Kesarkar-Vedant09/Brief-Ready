import React, { createContext, useContext, useState, useEffect } from 'react';
import { analyzeClientRequest, buildDraftBriefText } from '../engine/briefEngine';

const BriefContext = createContext(null);

const STORAGE_KEYS = {
  USER: 'briefready_user_v2',
  USERS_DB: 'briefready_users_db_v2',
  PROJECTS: 'briefready_projects_v2',
  PARTNERS: 'briefready_partners_v2',
  TEAM: 'briefready_team_v2',
  GROUPS: 'briefready_groups_v2',
  TASKS: 'briefready_tasks_v2',
  THEME: 'briefready_theme_v2',
  OFFLINE_SIM: 'briefready_offline_sim_v2',
  SYNC_QUEUE: 'briefready_sync_queue_v2',
};

const SEED_TEAM = [
  { id: 'tm-1', name: 'Vedant D. Kesarkar', role: 'Team Lead & Product', initials: 'VK', color: '#5B4DFB', workload: 82, completedBase: 24 },
  { id: 'tm-2', name: 'Yashraj Y. Kachare', role: 'Frontend & UI/UX', initials: 'YK', color: '#10B981', workload: 90, completedBase: 30 },
  { id: 'tm-3', name: 'Aryan S. Dale', role: 'Rule Engine & Backend', initials: 'AD', color: '#F59E0B', workload: 74, completedBase: 18 },
  { id: 'tm-4', name: 'Zeba Y. Patel', role: 'QA & Docs', initials: 'ZP', color: '#EC4899', workload: 68, completedBase: 22 },
];

const SEED_GROUPS = [
  {
    id: 'grp-ecom',
    name: 'E-Commerce Builders Guild',
    projectType: 'E-Commerce & Shopping Carts',
    members: ['Vedant D. Kesarkar', 'Yashraj Y. Kachare'],
    description: 'Freelancers collaborating on Shopify, React storefronts, and payment gateway scopes.',
  },
  {
    id: 'grp-saas',
    name: 'SaaS & Admin Portals Crew',
    projectType: 'Web Apps & Dashboards',
    members: ['Aryan S. Dale', 'Zeba Y. Patel'],
    description: 'Specialists handling auth, role-based dashboards, and multi-page client portals.',
  },
];

const SEED_TASKS = [
  { id: 'tk-1', title: 'UrbanCraft Cart Scope Validation', projectId: 'proj-urbancraft-101', assigneeId: 'tm-1', status: 'Completed', priority: 'High Priority', dueDate: '2026-12-12' },
  { id: 'tk-2', title: 'Evidence Guard Keyword Dictionary', projectId: 'proj-urbancraft-101', assigneeId: 'tm-3', status: 'Completed', priority: 'Medium Priority', dueDate: '2026-12-14' },
  { id: 'tk-3', title: 'E-commerce Checkout Flow & Gateway Qs', projectId: 'proj-urbancraft-101', assigneeId: 'tm-2', status: 'In Progress', priority: 'At Risk', dueDate: '2026-12-15' },
  { id: 'tk-4', title: 'FinServe Login & Admin Impact Calc', projectId: 'proj-finserve-102', assigneeId: 'tm-1', status: 'In Progress', priority: 'High Priority', dueDate: '2026-12-18' },
  { id: 'tk-5', title: 'Studio Bloom Gallery Acceptance List', projectId: 'proj-bloom-103', assigneeId: 'tm-4', status: 'Completed', priority: 'Low Priority', dueDate: '2026-12-19' },
  { id: 'tk-6', title: 'FinServe Responsibility Gap Sign-off', projectId: 'proj-finserve-102', assigneeId: 'tm-2', status: 'To Do', priority: 'Medium Priority', dueDate: '2026-12-22' },
  { id: 'tk-7', title: 'GreenLeaf Final Scope PDF Handoff', projectId: 'proj-greenleaf-104', assigneeId: 'tm-4', status: 'Completed', priority: 'Low Priority', dueDate: '2026-12-10' },
  { id: 'tk-8', title: 'Dependency Rules Regression Suite', projectId: 'proj-bloom-103', assigneeId: 'tm-3', status: 'In Progress', priority: 'Medium Priority', dueDate: '2026-12-24' },
];

function createSeedProjects() {
  const p1Text =
    'Build an e-commerce website with a shopping cart. Customers should browse products and buy online with payment. Needs to look modern and be ready quickly.';
  const a1 = analyzeClientRequest(p1Text);

  const p2Text =
    'A four-page website with home, about, services, and a contact form. Client will provide brand logo. Deadline is 25 April.';
  const a2 = analyzeClientRequest(p2Text);
  a2.clarificationQuestions = a2.clarificationQuestions.map((q, idx) =>
    idx === 0
      ? { ...q, answer: 'Client provides all text & images', clientComment: 'Brand folder ready on Google Drive.', resolved: true }
      : { ...q, answer: 'Forward to client email', clientComment: 'Send leads to hello@finserve.in', resolved: true }
  );

  const p3Text =
    'Build a modern website quickly for our studio with a contact form and nice gallery. Maybe add blog later.';
  const a3 = analyzeClientRequest(p3Text);
  a3.clarificationQuestions = a3.clarificationQuestions.map((q) => ({
    ...q,
    answer: q.suggestedOptions?.[0] || 'Confirmed',
    clientComment: 'Approved in call; blog deferred to Phase 2.',
    resolved: true,
  }));

  const p4Text =
    'Build a 5-page portfolio website with gallery, contact form, and responsive layout. Client will provide content and brand kit. Deadline is 10 May. Hosting on Vercel.';
  const a4 = analyzeClientRequest(p4Text);

  return [
    {
      id: 'proj-urbancraft-101',
      projectName: 'UrbanCraft Online Store',
      clientName: 'Aarav Mehta',
      clientCompany: 'UrbanCraft Retail Pvt Ltd',
      clientEmail: 'aarav@urbancraft.in',
      clientPhone: '+91 98230 41209',
      assignedMemberId: 'tm-2',
      deadline: '2026-12-15',
      priority: 'At Risk',
      budget: 65000,
      paidAmount: 32500,
      paymentStatus: 'Partial',
      freelancerName: 'Vedant D. Kesarkar',
      createdAt: '2026-12-08',
      updatedAt: '2026-12-09',
      status: 'SHARED_WITH_CLIENT',
      shareCode: 'BR-UC101',
      ...a1,
      impactComparison: {
        originalRequest: p1Text,
        proposedAddition: 'Admin dashboard and order tracking',
        effortInputs: { 'Admin dashboard': 16, 'Order tracking': 8 },
      },
      clientReviewHistory: [
        { date: '2026-12-09', actor: 'Freelancer', action: 'Shared draft brief and 6 clarification questions with client.' },
      ],
    },
    {
      id: 'proj-finserve-102',
      projectName: 'FinServe Client Portal',
      clientName: 'Rohan Kulkarni',
      clientCompany: 'FinServe Advisory',
      clientEmail: 'rohan@finserve.in',
      clientPhone: '+91 97651 88210',
      assignedMemberId: 'tm-1',
      deadline: '2026-12-18',
      priority: 'High Priority',
      budget: 82000,
      paidAmount: 41000,
      paymentStatus: 'Partial',
      freelancerName: 'Vedant D. Kesarkar',
      createdAt: '2026-12-06',
      updatedAt: '2026-12-10',
      status: 'CLIENT_RESPONDED',
      shareCode: 'BR-FS102',
      ...a2,
      impactComparison: {
        originalRequest: p2Text,
        proposedAddition: 'I also want login, payment and an admin dashboard.',
        effortInputs: {
          'User login & authentication (needs specifics)': 8,
          'Online payment integration (needs specifics)': 12,
          'Admin dashboard (needs specifics)': 20,
        },
      },
      clientReviewHistory: [
        { date: '2026-12-07', actor: 'Freelancer', action: 'Shared initial brief & scope map.' },
        { date: '2026-12-10', actor: 'Client', action: 'Submitted answers and comments for clarification questions.' },
      ],
    },
    {
      id: 'proj-bloom-103',
      projectName: 'Studio Bloom Revamp',
      clientName: 'Priya Nair',
      clientCompany: 'Studio Bloom Design',
      clientEmail: 'priya@studiobloom.co',
      clientPhone: '+91 99210 55102',
      assignedMemberId: 'tm-3',
      deadline: '2026-12-24',
      priority: 'Medium Priority',
      budget: 45000,
      paidAmount: 0,
      paymentStatus: 'Pending',
      freelancerName: 'Yashraj Y. Kachare',
      createdAt: '2026-12-04',
      updatedAt: '2026-12-10',
      status: 'UPDATED_SCOPE',
      shareCode: 'BR-SB103',
      ...a3,
      impactComparison: {
        originalRequest: p3Text,
        proposedAddition: '',
        effortInputs: {},
      },
      clientReviewHistory: [
        { date: '2026-12-05', actor: 'Freelancer', action: 'Shared initial scope map.' },
        { date: '2026-12-08', actor: 'Client', action: 'Submitted responses clarifying timeline & blog deferral.' },
        { date: '2026-12-10', actor: 'Freelancer', action: 'Updated project brief and decision ledger. Ready for final confirmation.' },
      ],
    },
    {
      id: 'proj-greenleaf-104',
      projectName: 'GreenLeaf Studio Website',
      clientName: 'Sneha Joshi',
      clientCompany: 'GreenLeaf Organics',
      clientEmail: 'sneha@greenleaf.in',
      clientPhone: '+91 98114 30982',
      assignedMemberId: 'tm-4',
      deadline: '2026-12-10',
      priority: 'Low Priority',
      budget: 56000,
      paidAmount: 56000,
      paymentStatus: 'Paid',
      freelancerName: 'Aryan S. Dale',
      createdAt: '2026-12-01',
      updatedAt: '2026-12-05',
      status: 'FINALIZED',
      shareCode: 'BR-GL104',
      ...a4,
      impactComparison: {
        originalRequest: p4Text,
        proposedAddition: '',
        effortInputs: {},
      },
      clientReviewHistory: [
        { date: '2026-12-02', actor: 'Freelancer', action: 'Shared project brief & scope map.' },
        { date: '2026-12-04', actor: 'Client', action: 'Answered hosting & asset questions.' },
        { date: '2026-12-05', actor: 'Client', action: 'Confirmed Project Scope — Finalized Project Understanding.' },
      ],
    },
  ];
}

const DEFAULT_USERS = [
  { id: 'u-freelancer-1', name: 'Vedant D. Kesarkar', email: 'vedant@briefready.dev', password: 'demo', role: 'freelancer', title: 'Team Lead • Marshall_Phoenix' },
  { id: 'u-client-1', name: 'Aarav Mehta', email: 'aarav@urbancraft.in', password: 'demo', role: 'client', title: 'Client • UrbanCraft Retail' },
  { id: 'u-partner-1', name: 'JSCOE Innovation Lab', email: 'partner@jscoe.edu', password: 'demo', role: 'partner', title: 'Partner Organization' },
];

export function BriefProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem(STORAGE_KEYS.THEME) || 'dark');
  const [browserOnline, setBrowserOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [offlineSim, setOfflineSim] = useState(() => localStorage.getItem(STORAGE_KEYS.OFFLINE_SIM) === 'true');
  const [syncQueue, setSyncQueue] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SYNC_QUEUE);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const isOnline = browserOnline && !offlineSim;

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [usersDb, setUsersDb] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USERS_DB);
      return saved ? JSON.parse(saved) : DEFAULT_USERS;
    } catch {
      return DEFAULT_USERS;
    }
  });

  const [projects, setProjects] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PROJECTS);
      return saved ? JSON.parse(saved) : createSeedProjects();
    } catch {
      return createSeedProjects();
    }
  });

  const [teamMembers, setTeamMembers] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TEAM);
      return saved ? JSON.parse(saved) : SEED_TEAM;
    } catch {
      return SEED_TEAM;
    }
  });

  const [freelancerGroups, setFreelancerGroups] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.GROUPS);
      return saved ? JSON.parse(saved) : SEED_GROUPS;
    } catch {
      return SEED_GROUPS;
    }
  });

  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TASKS);
      return saved ? JSON.parse(saved) : SEED_TASKS;
    } catch {
      return SEED_TASKS;
    }
  });

  const [partners, setPartners] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PARTNERS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Sync theme class on <html>
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    if (theme === 'day') {
      document.documentElement.classList.add('theme-day');
    } else {
      document.documentElement.classList.remove('theme-day');
    }
  }, [theme]);

  // Listen to browser online/offline
  useEffect(() => {
    const onOnline = () => setBrowserOnline(true);
    const onOffline = () => setBrowserOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.OFFLINE_SIM, String(offlineSim));
  }, [offlineSim]);

  // Auto-flush offline queue when returning online
  useEffect(() => {
    if (isOnline && syncQueue.length > 0) {
      const timer = setTimeout(() => {
        setSyncQueue([]);
        localStorage.setItem(STORAGE_KEYS.SYNC_QUEUE, '[]');
      }, 900);
      return () => clearTimeout(timer);
    }
  }, [isOnline, syncQueue.length]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USERS_DB, JSON.stringify(usersDb));
  }, [usersDb]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TEAM, JSON.stringify(teamMembers));
  }, [teamMembers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.GROUPS, JSON.stringify(freelancerGroups));
  }, [freelancerGroups]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PARTNERS, JSON.stringify(partners));
  }, [partners]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SYNC_QUEUE, JSON.stringify(syncQueue));
  }, [syncQueue]);

  const recordOfflineOp = (label) => {
    if (!isOnline) {
      setSyncQueue((prev) => [...prev, { id: Date.now(), label, ts: new Date().toLocaleTimeString() }]);
    }
  };

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'day' : 'dark'));
  const toggleOfflineMode = () => setOfflineSim((prev) => !prev);

  // Auth actions
  const login = ({ email, password, role }) => {
    const found = usersDb.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && (!role || u.role === role)
    );
    if (!found) {
      return { ok: false, error: 'No account found for this email and role. Try Demo Login or Sign Up.' };
    }
    if (found.password !== password) {
      return { ok: false, error: 'Incorrect password. (Demo password is "demo")' };
    }
    setUser(found);
    return { ok: true, user: found };
  };

  const register = ({ name, email, password, role, title }) => {
    const exists = usersDb.some((u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.role === role);
    if (exists) {
      return { ok: false, error: 'An account with this email already exists for this role.' };
    }
    const newUser = {
      id: `u-${role}-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role,
      title: title || (role === 'freelancer' ? 'Freelancer / Studio' : 'Client Stakeholder'),
    };
    setUsersDb((prev) => [...prev, newUser]);
    setUser(newUser);
    return { ok: true, user: newUser };
  };

  const loginDemo = (role) => {
    const demoUser = usersDb.find((u) => u.role === role) || DEFAULT_USERS.find((u) => u.role === role);
    setUser(demoUser);
    return demoUser;
  };

  const logout = () => setUser(null);

  // Project & Client actions
  const createProject = ({
    projectName,
    clientName,
    clientCompany = '',
    clientEmail = '',
    clientPhone = '',
    budget = 40000,
    deadline = '2026-12-30',
    priority = 'Medium Priority',
    assignedMemberId = 'tm-1',
    rawRequest,
  }) => {
    const analysis = analyzeClientRequest(rawRequest);
    const today = new Date().toISOString().split('T')[0];
    const newProj = {
      id: `proj-${Date.now()}`,
      projectName: projectName.trim() || 'Untitled Scope Project',
      clientName: clientName.trim() || 'Client Stakeholder',
      clientCompany: clientCompany.trim() || 'Independent Client',
      clientEmail: clientEmail.trim() || 'client@example.com',
      clientPhone: clientPhone.trim() || '+91 98000 00000',
      assignedMemberId,
      deadline,
      priority,
      budget: Number(budget) || 0,
      paidAmount: 0,
      paymentStatus: 'Pending',
      freelancerName: user?.name || 'Vedant D. Kesarkar',
      createdAt: today,
      updatedAt: today,
      status: 'DRAFT',
      shareCode: `BR-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
      ...analysis,
      impactComparison: {
        originalRequest: rawRequest,
        proposedAddition: '',
        effortInputs: {},
      },
      clientReviewHistory: [
        { date: today, actor: 'Freelancer', action: 'Created client request and ran Requirement Intelligence Engine.' },
      ],
    };
    setProjects((prev) => [newProj, ...prev]);
    recordOfflineOp(`Created project ${newProj.projectName}`);
    return newProj;
  };

  const updateProject = (projectId, updater) => {
    const today = new Date().toISOString().split('T')[0];
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== projectId) return p;
        const next = typeof updater === 'function' ? updater(p) : { ...p, ...updater };
        return { ...next, updatedAt: today };
      })
    );
    recordOfflineOp(`Updated project ${projectId}`);
  };

  const reanalyzeProject = (projectId, rawRequest) => {
    const today = new Date().toISOString().split('T')[0];
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== projectId) return p;
        const analysis = analyzeClientRequest(rawRequest, p.decisionLedger);
        if (!analysis) return p;
        return {
          ...p,
          ...analysis,
          updatedAt: today,
          clientReviewHistory: [
            ...(p.clientReviewHistory || []),
            { date: today, actor: 'Freelancer', action: 'Re-ran Requirement Intelligence Engine & Evidence Guard.' },
          ],
        };
      })
    );
    recordOfflineOp('Analyzed client request');
  };

  const shareWithClient = (projectId) => {
    const today = new Date().toISOString().split('T')[0];
    updateProject(projectId, (p) => ({
      ...p,
      status: p.status === 'CLIENT_RESPONDED' ? 'UPDATED_SCOPE' : 'SHARED_WITH_CLIENT',
      draftBrief: p.draftBrief || buildDraftBriefText(p),
      clientReviewHistory: [
        ...(p.clientReviewHistory || []),
        {
          date: today,
          actor: 'Freelancer',
          action:
            p.status === 'CLIENT_RESPONDED'
              ? 'Updated project brief and decisions; sent updated scope to client.'
              : `Shared project brief (${p.shareCode}) with client for review.`,
        },
      ],
    }));
  };

  const submitClientResponses = (projectId, updatedQuestions, generalFeedback = '') => {
    const today = new Date().toISOString().split('T')[0];
    updateProject(projectId, (p) => ({
      ...p,
      status: 'CLIENT_RESPONDED',
      clarificationQuestions: updatedQuestions,
      generalClientFeedback: generalFeedback,
      clientReviewHistory: [
        ...(p.clientReviewHistory || []),
        {
          date: today,
          actor: 'Client',
          action: 'Submitted answers and comments to clarification questions.',
        },
      ],
    }));
  };

  const applyClientResponsesToBrief = (projectId) => {
    const today = new Date().toISOString().split('T')[0];
    updateProject(projectId, (p) => {
      const answeredQs = (p.clarificationQuestions || []).filter((q) => q.answer || q.clientComment);
      const newScopeItems = (p.scopeItems || []).map((item) => {
        if (item.bucket === 'PENDING' && answeredQs.length > 0) {
          return { ...item, bucket: 'IN_SCOPE', status: 'CONFIRMED', note: 'Clarified via client response' };
        }
        return item;
      });

      const newLedger = (p.decisionLedger || []).map((d) => {
        const matchingQ = answeredQs.find(
          (q) =>
            q.question.toLowerCase().includes(d.decision.toLowerCase().split(' ')[0]) ||
            q.source.toLowerCase().includes(d.decision.toLowerCase().split(' ')[0])
        );
        if (matchingQ && d.status === 'Pending') {
          return {
            ...d,
            status: 'Confirmed',
            value: matchingQ.answer || matchingQ.clientComment,
            updatedAt: today,
            history: [
              ...(d.history || []),
              { date: today, note: `Client confirmed: ${matchingQ.answer || matchingQ.clientComment}` },
            ],
          };
        }
        return d;
      });

      const nextProj = {
        ...p,
        scopeItems: newScopeItems,
        decisionLedger: newLedger,
        status: 'UPDATED_SCOPE',
      };
      nextProj.draftBrief = buildDraftBriefText(nextProj);
      nextProj.clientReviewHistory = [
        ...(p.clientReviewHistory || []),
        {
          date: today,
          actor: 'Freelancer',
          action: 'Reviewed client responses, updated project brief & decision ledger, and requested final scope confirmation.',
        },
      ];
      return nextProj;
    });
  };

  const clientDecisionOnUpdatedScope = (projectId, isCorrect, revisionNote = '') => {
    const today = new Date().toISOString().split('T')[0];
    updateProject(projectId, (p) => ({
      ...p,
      status: isCorrect ? 'FINALIZED' : 'CLIENT_RESPONDED',
      generalClientFeedback: isCorrect ? p.generalClientFeedback : revisionNote || p.generalClientFeedback,
      clientReviewHistory: [
        ...(p.clientReviewHistory || []),
        {
          date: today,
          actor: 'Client',
          action: isCorrect
            ? 'Confirmed Project Scope — Finalized Project Understanding.'
            : `Requested scope adjustments: "${revisionNote || 'Additional clarification needed'}"`,
        },
      ],
    }));
  };

  const addFreelancerGroup = ({ name, projectType, description }) => {
    const grp = {
      id: `grp-${Date.now()}`,
      name: name.trim(),
      projectType: projectType.trim() || 'General Web Projects',
      members: [user?.name || 'Vedant D. Kesarkar'],
      description: description.trim() || 'Collaborative group for similar project scopes.',
    };
    setFreelancerGroups((prev) => [grp, ...prev]);
    recordOfflineOp(`Created group ${grp.name}`);
  };

  const joinFreelancerGroup = (groupId) => {
    const memberName = user?.name || 'Vedant D. Kesarkar';
    setFreelancerGroups((prev) =>
      prev.map((g) =>
        g.id === groupId && !g.members.includes(memberName)
          ? { ...g, members: [...g.members, memberName] }
          : g
      )
    );
  };

  const submitClientNewRequest = ({ projectName, rawRequest }) => {
    const analysis = analyzeClientRequest(rawRequest);
    const today = new Date().toISOString().split('T')[0];
    const newProj = {
      id: `proj-${Date.now()}`,
      projectName: projectName.trim() || 'Client Scope Request',
      clientName: user?.name || 'Client',
      clientCompany: user?.title || 'Client Account',
      clientEmail: user?.email || 'client@example.com',
      clientPhone: '+91 98000 00000',
      assignedMemberId: 'tm-1',
      deadline: '2026-12-30',
      priority: 'High Priority',
      budget: 50000,
      paidAmount: 0,
      paymentStatus: 'Pending',
      freelancerName: 'Vedant D. Kesarkar',
      createdAt: today,
      updatedAt: today,
      status: 'SHARED_WITH_CLIENT',
      isAutoIncoming: true,
      shareCode: `BR-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
      ...analysis,
      impactComparison: {
        originalRequest: rawRequest,
        proposedAddition: '',
        effortInputs: {},
      },
      clientReviewHistory: [
        { date: today, actor: 'Client', action: 'Created & auto-submitted project request to Freelancer hub.' },
      ],
    };
    setProjects((prev) => [newProj, ...prev]);
    recordOfflineOp(`Client submitted ${newProj.projectName}`);
    return newProj;
  };

  // Team & Task Actions
  const addTeamMember = ({ name, role }) => {
    const parts = name.trim().split(/\s+/);
    const initials = parts.length >= 2 ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase() : name.slice(0, 2).toUpperCase();
    const palette = ['#5B4DFB', '#10B981', '#F59E0B', '#EC4899', '#06B6D4'];
    const member = {
      id: `tm-${Date.now()}`,
      name: name.trim(),
      role: role.trim() || 'Developer',
      initials,
      color: palette[teamMembers.length % palette.length],
      workload: 55,
      completedBase: 4,
    };
    setTeamMembers((prev) => [...prev, member]);
    recordOfflineOp(`Added team member ${member.name}`);
  };

  const addTask = ({ title, projectId, assigneeId, priority = 'Medium Priority', dueDate }) => {
    const t = {
      id: `tk-${Date.now()}`,
      title: title.trim(),
      projectId,
      assigneeId,
      status: 'In Progress',
      priority,
      dueDate: dueDate || '2026-12-28',
    };
    setTasks((prev) => [t, ...prev]);
    recordOfflineOp(`Added task ${t.title}`);
  };

  const cycleTaskStatus = (taskId) => {
    const order = ['To Do', 'In Progress', 'Completed'];
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const nextStatus = order[(order.indexOf(t.status) + 1) % order.length];
        return { ...t, status: nextStatus };
      })
    );
    recordOfflineOp('Updated task status');
  };

  const recordPayment = (projectId, amount) => {
    updateProject(projectId, (p) => {
      const nextPaid = Math.min(p.budget || amount, (p.paidAmount || 0) + Number(amount));
      const paymentStatus = nextPaid >= (p.budget || 0) ? 'Paid' : nextPaid > 0 ? 'Partial' : 'Pending';
      return { ...p, paidAmount: nextPaid, paymentStatus };
    });
  };

  const registerPartner = (partnerData) => {
    const entry = {
      id: `partner-${Date.now()}`,
      ...partnerData,
      submittedAt: new Date().toISOString().split('T')[0],
      status: 'Approved & Active',
    };
    setPartners((prev) => [entry, ...prev]);
    recordOfflineOp(`Registered partner ${partnerData.organizationName}`);
    return entry;
  };

  const resetDemoData = () => {
    const seeded = createSeedProjects();
    setProjects(seeded);
    setTeamMembers(SEED_TEAM);
    setTasks(SEED_TASKS);
  };

  return (
    <BriefContext.Provider
      value={{
        theme,
        toggleTheme,
        isOnline,
        offlineSim,
        toggleOfflineMode,
        syncQueue,
        user,
        projects,
        teamMembers,
        freelancerGroups,
        tasks,
        partners,
        login,
        register,
        loginDemo,
        logout,
        createProject,
        updateProject,
        reanalyzeProject,
        shareWithClient,
        submitClientResponses,
        applyClientResponsesToBrief,
        clientDecisionOnUpdatedScope,
        addTeamMember,
        addFreelancerGroup,
        joinFreelancerGroup,
        submitClientNewRequest,
        addTask,
        cycleTaskStatus,
        recordPayment,
        registerPartner,
        resetDemoData,
      }}
    >
      {children}
    </BriefContext.Provider>
  );
}

export function useBrief() {
  const ctx = useContext(BriefContext);
  if (!ctx) throw new Error('useBrief must be used within BriefProvider');
  return ctx;
}
