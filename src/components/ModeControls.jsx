import React from 'react';
import { Sun, Moon, Wifi, WifiOff } from 'lucide-react';
import { useBrief } from '../context/BriefContext';

export default function ModeControls({ compact = false }) {
  const { theme, toggleTheme, isOnline, toggleOfflineMode, syncQueue } = useBrief();

  return (
    <div className="flex items-center gap-2">
      {/* Online / Offline Mode Pill */}
      <button
        type="button"
        onClick={toggleOfflineMode}
        title={isOnline ? 'Online Mode (click to test Offline Mode)' : 'Offline Mode — working from local cache & storage'}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
          isOnline
            ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-400 hover:bg-emerald-500/25'
            : 'bg-amber-500/15 border-amber-500/40 text-amber-400 hover:bg-amber-500/25'
        }`}
      >
        {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
        {!compact && <span>{isOnline ? 'Online' : `Offline (${syncQueue.length} queued)`}</span>}
      </button>

      {/* Dark / Day Theme Toggle Pill (like FlowAI top bar switch) */}
      <button
        type="button"
        onClick={toggleTheme}
        title={theme === 'dark' ? 'Switch to Day Mode' : 'Switch to Dark Mode'}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-200 transition-all"
      >
        {theme === 'dark' ? (
          <>
            <Moon className="w-3.5 h-3.5 text-indigo-400" />
            {!compact && <span>Dark</span>}
          </>
        ) : (
          <>
            <Sun className="w-3.5 h-3.5 text-amber-500" />
            {!compact && <span>Day</span>}
          </>
        )}
      </button>
    </div>
  );
}
