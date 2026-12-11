import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0A0C15]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/marshall-phoenix.jpg"
              alt="Marshall_Phoenix Emblem"
              className="w-9 h-9 rounded-lg object-cover border border-amber-400/40"
            />
            <div>
              <span className="text-base font-bold text-white block leading-none">BriefReady</span>
              <span className="text-[11px] text-amber-400 font-semibold">Team Marshall_Phoenix</span>
            </div>
          </div>

          <p className="text-sm text-slate-400">
            © 2026 BriefReady • Marshall_Phoenix (JSCOE, Hadapsar) • CodeElitePune - HackWithPune
          </p>

          <div className="flex items-center gap-4 text-sm">
            <Link to="/partner-registration" className="text-indigo-400 hover:text-indigo-300 font-medium">
              Partner with Us
            </Link>
            <span className="text-slate-600">•</span>
            <span className="text-slate-300 font-medium">Works Online &amp; Offline</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
