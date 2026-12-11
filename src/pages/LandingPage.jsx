import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUp,
  Quote,
  GitBranch,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  SlidersHorizontal,
  Building2,
  Users,
  FileCheck2,
  HelpCircle,
  Zap,
  Wifi,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { RevealWords, RevealBlock } from '../components/ScrollReveal';
import { useBrief } from '../context/BriefContext';

export default function LandingPage() {
  const navigate = useNavigate();
  const { loginDemo } = useBrief();
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const partnerBenefits = [
    {
      icon: <Building2 className="w-7 h-7 text-indigo-400" />,
      title: 'Agency & Studio Workspaces',
      description: 'Standardize scope intake across sales and delivery teams so requirements never get lost in handoff.',
    },
    {
      icon: <Users className="w-7 h-7 text-emerald-400" />,
      title: 'Client Collaboration Portal',
      description: 'Share reviewable project briefs and one-round clarification questions clients can answer fast.',
    },
    {
      icon: <ShieldCheck className="w-7 h-7 text-amber-400" />,
      title: 'Online & Offline Ready',
      description: '100% transparent rule engine runs locally in your browser—works seamlessly both online and offline.',
    },
    {
      icon: <SlidersHorizontal className="w-7 h-7 text-purple-400" />,
      title: 'Scope Impact & Earnings',
      description: 'Track client requests, team tasks, upcoming deadlines, decision history, and project earnings.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col flow-bg">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left copy */}
            <div className="lg:col-span-6 space-y-6">
              <RevealWords
                as="h1"
                text="From a messy request to a clear project scope — with nothing guessed."
                className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.12]"
                highlightMap={{
                  project: 'bg-gradient-to-r from-[#7C69EF] to-[#5B4DFB] bg-clip-text text-transparent',
                  scope: 'bg-gradient-to-r from-[#5B4DFB] to-emerald-400 bg-clip-text text-transparent',
                }}
              />

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Paste any informal client chat or email. BriefReady separates{' '}
                <span className="text-emerald-400 font-medium">Confirmed</span> requirements from{' '}
                <span className="text-amber-400 font-medium">Unclear</span> wording and{' '}
                <span className="text-rose-400 font-medium">Missing</span> decisions—quoting the client&apos;s exact words in both{' '}
                <strong className="text-white">Online &amp; Offline</strong> modes and{' '}
                <strong className="text-white">Dark &amp; Day</strong> themes.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-1">
                <Link
                  to="/get-started"
                  className="flow-glow-btn text-white px-7 py-3.5 rounded-xl font-semibold text-base inline-flex items-center gap-2"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  onClick={() => {
                    loginDemo('freelancer');
                    navigate('/freelancer/dashboard');
                  }}
                  className="px-6 py-3.5 rounded-xl font-semibold text-base bg-white/5 hover:bg-white/10 text-slate-100 border border-white/15 transition-all inline-flex items-center gap-2"
                >
                  <Zap className="w-4 h-4 text-amber-400" />
                  Try Freelancer Hub
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/15 border border-emerald-500/25 text-emerald-400">
                    <Quote className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Evidence Guard</p>
                    <p className="text-xs text-slate-400">Exact quote verification</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#5B4DFB]/20 border border-[#5B4DFB]/35 text-indigo-400">
                    <GitBranch className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Project Scope Map</p>
                    <p className="text-xs text-slate-400">In Scope, Pending, Not Agreed</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-amber-500/15 border border-amber-500/25 text-amber-400">
                    <Wifi className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Online &amp; Offline</p>
                    <p className="text-xs text-slate-400">PWA local sync + Dark/Day UI</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Preview Card */}
            <div className="lg:col-span-6">
              <div className="flow-card rounded-3xl p-6 sm:p-7 relative overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <img
                      src="/marshall-phoenix.jpg"
                      alt="Phoenix Badge"
                      className="w-6 h-6 rounded-md object-cover"
                    />
                    <span className="text-[11px] font-bold uppercase tracking-widest text-indigo-300">
                      Marshall_Phoenix Scope Preview
                    </span>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-semibold">
                    Zero Guessing
                  </span>
                </div>

                <div className="rounded-2xl bg-[#0D101D] border border-white/10 p-4 mb-5">
                  <p className="text-sm sm:text-base font-medium italic text-slate-100">
                    &ldquo;Build an e-commerce website with a shopping cart&rdquo;
                  </p>
                </div>

                <div className="text-center text-[11px] font-semibold uppercase tracking-widest text-slate-400 mb-3">
                  Project Scope Map ↓
                </div>

                <div className="space-y-3">
                  <div className="rounded-xl p-3.5 bg-emerald-500/10 border-l-4 border-emerald-400 border border-emerald-500/20 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block">
                        In Scope • Confirmed
                      </span>
                      <span className="text-sm font-semibold text-white">Shopping cart</span>
                    </div>
                    <span className="text-xs text-emerald-300 bg-emerald-500/15 px-2.5 py-1 rounded-full">
                      Quote: &ldquo;shopping cart&rdquo;
                    </span>
                  </div>

                  <div className="rounded-xl p-3.5 bg-amber-500/10 border-l-4 border-amber-400 border border-amber-500/20 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
                        Pending • Needs Clarification
                      </span>
                      <span className="text-sm font-semibold text-white">Payment gateway selection</span>
                    </div>
                    <span className="text-xs text-amber-300 bg-amber-500/15 px-2.5 py-1 rounded-full">
                      Hidden Dependency
                    </span>
                  </div>

                  <div className="rounded-xl p-3.5 bg-slate-500/10 border-l-4 border-slate-400 border border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                        Not Agreed
                      </span>
                      <span className="text-sm font-semibold text-slate-200">Mobile application</span>
                    </div>
                    <span className="text-xs text-slate-400 bg-white/5 px-2.5 py-1 rounded-full">
                      Not in scope
                    </span>
                  </div>

                  <div className="rounded-xl p-3.5 bg-rose-500/10 border-l-4 border-rose-400 border border-rose-500/20 flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-rose-400 shrink-0" />
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400 block">
                        Question for Client
                      </span>
                      <span className="text-sm font-semibold text-white">Which payment gateway?</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/get-started')}
                  className="mt-5 w-full flow-glow-btn text-white py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2"
                >
                  Open Interactive Workspace
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-20 border-t border-white/5 bg-[#0D101B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <RevealWords
              as="h2"
              text="How BriefReady Works"
              className="text-3xl sm:text-4xl font-bold text-white mb-3"
              highlightMap={{ briefready: 'text-[#7C69EF]' }}
            />
            <div className="w-16 h-1 bg-gradient-to-r from-[#5B4DFB] to-emerald-400 mx-auto mb-4 rounded-full" />
            <RevealBlock delayMs={120}>
              <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto">
                Turning informal client chats into an editable, quote-backed brief and shared scope agreement before work begins.
              </p>
            </RevealBlock>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            <RevealBlock delayMs={80}>
              <div className="flow-card flow-card-hover rounded-2xl p-8 h-full">
                <div className="w-14 h-14 rounded-xl bg-[#5B4DFB]/15 border border-[#5B4DFB]/30 flex items-center justify-center mb-6">
                  <Quote className="w-7 h-7 text-indigo-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">1. Quote It &amp; Label It</h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  Paste the original request. Our rule engine classifies requirements into{' '}
                  <span className="text-emerald-400">Confirmed</span>,{' '}
                  <span className="text-amber-400">Unclear</span>, or{' '}
                  <span className="text-rose-400">Missing</span>—never silently inventing details.
                </p>
              </div>
            </RevealBlock>

            <RevealBlock delayMs={180}>
              <div className="flow-card flow-card-hover rounded-2xl p-8 h-full">
                <div className="w-14 h-14 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mb-6">
                  <GitBranch className="w-7 h-7 text-emerald-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">2. Map Scope &amp; Team Tasks</h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  Visualize boundaries across <strong className="text-slate-200">In Scope</strong>,{' '}
                  <strong className="text-slate-200">Pending</strong>, and{' '}
                  <strong className="text-slate-200">Not Agreed</strong> while managing clients, team workloads, deadlines, and earnings.
                </p>
              </div>
            </RevealBlock>

            <RevealBlock delayMs={280}>
              <div className="flow-card flow-card-hover rounded-2xl p-8 h-full">
                <div className="w-14 h-14 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center mb-6">
                  <FileCheck2 className="w-7 h-7 text-amber-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">3. Ask, Simulate &amp; Confirm</h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  Simulate effort impact on scope changes, share clarification questions with your client, and finalize project understanding together.
                </p>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* EXPECTED IMPACT & TEAM MARSHALL_PHOENIX SPOTLIGHT */}
      <section id="impact" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flow-card rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
            <div className="p-8 sm:p-12">
              <RevealWords
                as="h2"
                text="Expected Impact"
                className="text-3xl sm:text-4xl font-bold text-white mb-4"
                highlightMap={{ impact: 'text-[#7C69EF]' }}
              />
              <div className="w-12 h-1 bg-[#5B4DFB] rounded-full mb-6" />
              <ul className="space-y-5">
                <li className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-slate-300 leading-relaxed">
                    <strong className="text-white">Faster Scoping:</strong> Replace endless chat threads with one structured round of client questions.
                  </p>
                </li>
                <li className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-slate-300 leading-relaxed">
                    <strong className="text-white">Fewer Disputes &amp; Rework:</strong> Align client expectations and builder deliverables before coding starts.
                  </p>
                </li>
                <li className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-slate-300 leading-relaxed">
                    <strong className="text-white">Full Agency Visibility:</strong> Track client directory, team tasks, upcoming deadlines, and project earnings in one place.
                  </p>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-[#4F42E5] via-[#5B4DFB] to-[#3B2FB8] p-8 sm:p-12 text-white flex flex-col justify-center">
              <div className="max-w-md space-y-5">
                <div className="flex items-center gap-3">
                  <img
                    src="/marshall-phoenix.jpg"
                    alt="Marshall_Phoenix"
                    className="w-12 h-12 rounded-xl object-cover border-2 border-amber-300/70"
                  />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                      Team Marshall_Phoenix
                    </div>
                    <div className="text-xs text-indigo-100">JSCOE, Hadapsar • CodeElitePune</div>
                  </div>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold leading-snug">
                  &ldquo;If the tool is not sure, it asks — it never guesses.&rdquo;
                </h3>
                <p className="text-indigo-100 text-sm leading-relaxed">
                  Members: Vedant D. Kesarkar (Lead), Yashraj Y. Kachare, Aryan S. Dale, Zeba Y. Patel.
                </p>
                <div className="pt-2 flex flex-wrap gap-2">
                  <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/25 border border-emerald-300/40 font-semibold">CONFIRMED</span>
                  <span className="text-xs px-3 py-1 rounded-full bg-amber-500/25 border border-amber-300/40 font-semibold">UNCLEAR</span>
                  <span className="text-xs px-3 py-1 rounded-full bg-rose-500/25 border border-rose-300/40 font-semibold">MISSING</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNER WITH US SECTION */}
      <section className="py-20 border-t border-white/5 bg-gradient-to-b from-[#0B0D17] to-[#111528]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-14">
            <div className="lg:w-1/2 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#5B4DFB]/15 text-indigo-300 text-sm font-medium border border-[#5B4DFB]/30">
                <Building2 className="w-4 h-4" />
                <span>For Agencies, Studios &amp; Institutions</span>
              </div>

              <RevealWords
                as="h2"
                text="Standardize Scope Clarity Across Your Teams"
                className="text-4xl md:text-5xl font-extrabold text-white leading-tight"
                highlightMap={{
                  across: 'text-[#7C69EF]',
                  your: 'text-[#7C69EF]',
                  teams: 'text-[#7C69EF]',
                }}
              />

              <RevealBlock delayMs={100}>
                <p className="text-lg text-slate-300 leading-relaxed">
                  Join our network of development studios, freelance collectives, and startup incubators. Eliminate ambiguous briefs, track client approvals, and protect delivery timelines with BriefReady.
                </p>
              </RevealBlock>

              <div>
                <button
                  onClick={() => navigate('/partner-registration')}
                  className="flow-glow-btn text-white px-8 py-4 rounded-xl font-bold text-base inline-flex items-center gap-2"
                >
                  Partner with Us
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {partnerBenefits.map((item, idx) => (
                <RevealBlock key={idx} delayMs={idx * 90}>
                  <div className="flow-card flow-card-hover p-7 rounded-2xl group h-full">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#5B4DFB]/15 transition-colors">
                      {item.icon}
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </section>

      {showTopBtn && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-40 px-4 py-2.5 rounded-full flow-glow-btn text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-lg"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          Back to Top
        </button>
      )}

      <Footer />
    </div>
  );
}
