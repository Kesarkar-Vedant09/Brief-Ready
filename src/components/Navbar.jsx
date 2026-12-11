import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, LogOut, LayoutDashboard } from 'lucide-react';
import { useBrief } from '../context/BriefContext';
import ModeControls from './ModeControls';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useBrief();
  const navigate = useNavigate();
  const location = useLocation();

  const dashboardPath =
    user?.role === 'freelancer'
      ? '/freelancer/dashboard'
      : user?.role === 'client'
      ? '/client/dashboard'
      : '/partner-registration';

  const handleNavScroll = (hash) => {
    setOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0D17]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 gap-3">
          {/* Clean BriefReady Logo (no extra team badge) */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <img
              src="/marshall-phoenix.jpg"
              alt="BriefReady"
              className="w-9 h-9 rounded-xl object-cover border border-amber-400/50 shadow-md group-hover:scale-105 transition-transform"
            />
            <span className="text-lg font-extrabold tracking-tight text-white">BriefReady</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1.5">
            <button
              onClick={() => handleNavScroll('how-it-works')}
              className="text-sm font-medium text-slate-300 hover:text-white px-3 py-2 rounded-full hover:bg-white/5 transition-colors"
            >
              How It Works
            </button>
            <button
              onClick={() => handleNavScroll('impact')}
              className="text-sm font-medium text-slate-300 hover:text-white px-3 py-2 rounded-full hover:bg-white/5 transition-colors"
            >
              Impact
            </button>
            <Link
              to="/partner-registration"
              className="text-sm font-medium text-slate-300 hover:text-white px-3 py-2 rounded-full hover:bg-white/5 transition-colors"
            >
              Partner with Us
            </Link>

            <div className="mx-1">
              <ModeControls />
            </div>

            {user ? (
              <div className="flex items-center gap-2 ml-1">
                <Link
                  to={dashboardPath}
                  className="flow-glow-btn text-white px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  {user.role === 'freelancer' ? 'Freelancer Hub' : 'Client Portal'}
                </Link>
                <button
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  title="Log out"
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 ml-1">
                <Link
                  to="/login"
                  className="text-xs font-semibold text-slate-200 hover:text-white px-4 py-2 rounded-full border border-white/15 hover:border-white/30 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/get-started"
                  className="flow-glow-btn text-white px-5 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  Get Started
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>

          {/* Mobile controls */}
          <div className="flex lg:hidden items-center gap-2">
            <ModeControls compact />
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
              aria-label="Toggle Menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-white/10 bg-[#101322] px-4 py-3 space-y-2">
          <button
            onClick={() => handleNavScroll('how-it-works')}
            className="block w-full text-left px-3 py-2 rounded-lg text-slate-300 hover:bg-white/5 text-sm font-medium"
          >
            How It Works
          </button>
          <button
            onClick={() => handleNavScroll('impact')}
            className="block w-full text-left px-3 py-2 rounded-lg text-slate-300 hover:bg-white/5 text-sm font-medium"
          >
            Expected Impact
          </button>
          <Link
            to="/partner-registration"
            onClick={() => setOpen(false)}
            className="block px-3 py-2 rounded-lg text-slate-300 hover:bg-white/5 text-sm font-medium"
          >
            Partner with Us
          </Link>
          <div className="pt-1 pb-1">
            <ModeControls />
          </div>
          <Link
            to={user ? dashboardPath : '/get-started'}
            onClick={() => setOpen(false)}
            className="block text-center flow-glow-btn text-white px-4 py-2.5 rounded-xl text-sm font-semibold"
          >
            {user ? 'Go to Dashboard' : 'Get Started'}
          </Link>
        </div>
      )}
    </nav>
  );
}
