import React, { useMemo, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { AlertCircle, CheckCircle2, ArrowRight, Calculator, Sparkles } from 'lucide-react';
import { simulateScopeImpact } from '../engine/briefEngine';

export default function ScopeImpactSimulator({ project, onSaveImpact }) {
  const [proposedText, setProposedText] = useState(
    project?.impactComparison?.proposedAddition || 'I also want login, payment and an admin dashboard.'
  );
  const [effortMap, setEffortMap] = useState(project?.impactComparison?.effortInputs || {});

  const simulation = useMemo(
    () => simulateScopeImpact(project?.originalQuote || '', proposedText),
    [project?.originalQuote, proposedText]
  );

  const getHours = (feat) => {
    if (effortMap[feat.name] !== undefined) return Number(effortMap[feat.name]) || 0;
    return feat.hours;
  };

  const totalAddedHours = simulation.addedItems.reduce((sum, f) => sum + getHours(f), 0);

  const chartData = [
    { name: 'Original Scope', items: simulation.originalCount, fill: '#5B4DFB' },
    { name: 'Proposed Scope', items: simulation.proposedCount, fill: '#F59E0B' },
  ];

  const handleHoursChange = (featureName, val) => {
    const nextMap = { ...effortMap, [featureName]: Math.max(0, Number(val) || 0) };
    setEffortMap(nextMap);
    onSaveImpact?.({
      originalRequest: project?.originalQuote,
      proposedAddition: proposedText,
      effortInputs: nextMap,
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Request Comparison */}
      <div className="flow-card rounded-2xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-white">Scope Impact Simulator</h3>
            <p className="text-xs text-slate-400">
              Compare what happens to deliverables, decisions, and manual effort estimates when the client adds new requests.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setProposedText('I also want login, payment and an admin dashboard.')}
            className="text-xs px-3 py-1.5 rounded-lg bg-[#5B4DFB]/20 text-indigo-300 border border-[#5B4DFB]/35 hover:bg-[#5B4DFB]/30 inline-flex items-center gap-1.5 self-start"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Load PDF Example
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-11 gap-3 items-center">
          <div className="lg:col-span-5 rounded-xl bg-[#0D101D] border border-[#5B4DFB]/40 p-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 block mb-1">
              Original Request
            </span>
            <p className="text-sm text-slate-200 line-clamp-3">{project?.originalQuote}</p>
          </div>

          <div className="lg:col-span-1 flex justify-center">
            <ArrowRight className="w-5 h-5 text-indigo-400 rotate-90 lg:rotate-0" />
          </div>

          <div className="lg:col-span-5 rounded-xl bg-amber-500/10 border border-amber-500/40 p-4">
            <label className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block mb-1.5">
              New Proposed Addition (Editable)
            </label>
            <textarea
              rows={2}
              value={proposedText}
              onChange={(e) => {
                setProposedText(e.target.value);
                onSaveImpact?.({
                  originalRequest: project?.originalQuote,
                  proposedAddition: e.target.value,
                  effortInputs: effortMap,
                });
              }}
              className="w-full bg-[#0D101D]/80 border border-white/10 rounded-lg p-2.5 text-sm text-white outline-none focus:border-amber-400"
              placeholder='e.g. "I also want login, payment and an admin dashboard."'
            />
          </div>
        </div>
      </div>

      {/* 3-Column Simulator Grid (mirrors PDF Page 7) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Col 1: Original vs Proposed Chart */}
        <div className="flow-card rounded-2xl p-6 space-y-4">
          <h4 className="text-sm font-bold text-white">Original Scope vs. New Request</h4>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="space-y-1.5">
              <div className="px-2.5 py-1 rounded-md bg-[#5B4DFB]/25 text-indigo-200 font-bold text-center text-[11px]">
                ORIGINAL ({simulation.originalCount})
              </div>
              {simulation.originalItems.slice(0, 4).map((it) => (
                <div key={it.id} className="px-2.5 py-1.5 rounded-lg bg-[#0D101D] border border-white/10 text-slate-300 truncate">
                  {it.title}
                </div>
              ))}
            </div>

            <div className="space-y-1.5">
              <div className="px-2.5 py-1 rounded-md bg-amber-500/25 text-amber-200 font-bold text-center text-[11px]">
                ADDED (+{simulation.addedItems.length})
              </div>
              {simulation.addedItems.map((it) => (
                <div key={it.id} className="px-2.5 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-200 truncate">
                  {it.name}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <p className="text-[11px] text-slate-400 mb-2">Scope size (number of items)</p>
            <div className="h-36 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 16, left: 0, bottom: 0 }}>
                  <XAxis type="number" stroke="#64748B" fontSize={11} />
                  <YAxis dataKey="name" type="category" stroke="#CBD5E1" fontSize={11} width={96} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#131626',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '10px',
                      color: '#fff',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="items" radius={[0, 6, 6, 0]}>
                    {chartData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Col 2: The System Shows */}
        <div className="flow-card rounded-2xl p-6 space-y-4">
          <h4 className="text-sm font-bold text-white">What the System Shows</h4>
          <div className="space-y-3">
            {[
              {
                label: 'New functionality added',
                value: `${simulation.addedItems.length} new module(s) introduced`,
              },
              {
                label: 'Additional development tasks',
                value: `Scope grows from ${simulation.originalCount} to ${simulation.proposedCount} items`,
              },
              {
                label: 'New decisions required',
                value: `${simulation.newDecisions.length} extra clarification question(s) triggered`,
              },
              {
                label: 'Original vs proposed scope',
                value: `+${Math.round(((simulation.proposedCount - simulation.originalCount) / simulation.originalCount) * 100)}% scope expansion`,
              },
            ].map((row, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-white">{row.label}</div>
                  <div className="text-[11px] text-emerald-300/90 mt-0.5">{row.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Col 3: Effort Calculator */}
        <div className="flow-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Calculator className="w-4 h-4 text-amber-400" />
            <h4 className="text-sm font-bold text-white">Manual Effort Calculator</h4>
          </div>
          <p className="text-xs text-slate-400">
            Developer enters an estimated effort (hours) for each added feature; BriefReady calculates the difference.
          </p>

          <div className="rounded-xl overflow-hidden border border-white/10">
            <div className="grid grid-cols-3 bg-[#0D101D] px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <span className="col-span-2">Feature</span>
              <span className="text-right">Effort (h)</span>
            </div>
            <div className="divide-y divide-white/10">
              {simulation.addedItems.length === 0 ? (
                <div className="p-3 text-xs text-slate-500 text-center">Add new requirements above to calculate delta.</div>
              ) : (
                simulation.addedItems.map((feat) => (
                  <div key={feat.id} className="grid grid-cols-3 items-center px-3 py-2.5 bg-[#151829]">
                    <span className="col-span-2 text-xs text-slate-200 pr-2 truncate">{feat.name}</span>
                    <input
                      type="number"
                      min="0"
                      value={getHours(feat)}
                      onChange={(e) => handleHoursChange(feat.name, e.target.value)}
                      className="w-16 ml-auto text-center py-1 rounded-lg bg-[#0D101D] border border-amber-500/40 text-xs font-bold text-amber-300 outline-none focus:border-amber-400"
                    />
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-xl bg-emerald-500/15 border border-emerald-500/35 px-4 py-3 flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-200">Difference (added effort)</span>
            <span className="text-lg font-extrabold text-emerald-400">+ {totalAddedHours} h</span>
          </div>
        </div>
      </div>

      {/* Honest by Design Banner */}
      <div className="rounded-2xl bg-[#15182A] border border-[#5B4DFB]/35 px-5 py-4 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
          <AlertCircle className="w-4 h-4 text-amber-400" />
        </div>
        <p className="text-xs sm:text-sm text-slate-200">
          <strong className="text-indigo-300 uppercase text-xs tracking-wider mr-2">Honest by Design:</strong>
          We do <strong>not predict real cost or completion time</strong> without reliable manual developer estimates.
        </p>
      </div>
    </div>
  );
}
