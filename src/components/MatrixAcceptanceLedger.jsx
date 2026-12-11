import React, { useState } from 'react';
import { Users, CheckSquare, BookOpen, Plus, CheckCircle2, Clock } from 'lucide-react';

export default function MatrixAcceptanceLedger({
  project,
  onUpdateMatrix,
  onUpdateAcceptance,
  onUpdateLedger,
  readOnly = false,
}) {
  const [newDecision, setNewDecision] = useState('');

  const matrix = project?.responsibilityMatrix || [];
  const acceptanceGroups = project?.acceptanceGroups || [];
  const ledger = project?.decisionLedger || [];

  const cycleRole = (rowId, side) => {
    if (readOnly) return;
    const order = ['To confirm', 'Owner', 'Support', 'No'];
    const next = matrix.map((row) => {
      if (row.id !== rowId) return row;
      const idx = order.indexOf(row[side]);
      const nextVal = order[(idx + 1) % order.length];
      return { ...row, [side]: nextVal };
    });
    onUpdateMatrix(next);
  };

  const toggleMatrixConfirm = (rowId) => {
    if (readOnly) return;
    onUpdateMatrix(matrix.map((r) => (r.id === rowId ? { ...r, confirmed: !r.confirmed } : r)));
  };

  const toggleCriteriaItem = (groupId, itemId) => {
    const next = acceptanceGroups.map((g) => {
      if (g.id !== groupId) return g;
      return {
        ...g,
        items: g.items.map((it) => (it.id === itemId ? { ...it, checked: !it.checked } : it)),
      };
    });
    onUpdateAcceptance(next);
  };

  const toggleDecisionStatus = (decId) => {
    if (readOnly) return;
    const today = new Date().toISOString().split('T')[0];
    const next = ledger.map((d) => {
      if (d.id !== decId) return d;
      const newStatus = d.status === 'Confirmed' ? 'Pending' : 'Confirmed';
      return {
        ...d,
        status: newStatus,
        updatedAt: today,
        history: [...(d.history || []), { date: today, note: `Status marked ${newStatus}` }],
      };
    });
    onUpdateLedger(next);
  };

  const addDecision = (e) => {
    e.preventDefault();
    if (!newDecision.trim() || readOnly) return;
    const today = new Date().toISOString().split('T')[0];
    onUpdateLedger([
      ...ledger,
      {
        id: `dec-${Date.now()}`,
        decision: newDecision.trim(),
        status: 'Pending',
        value: 'Needs client input',
        updatedAt: today,
        history: [{ date: today, note: 'Added to Decision Ledger' }],
      },
    ]);
    setNewDecision('');
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      {/* Feature 4: Responsibility Gap Matrix */}
      <div className="flow-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-emerald-500/15 text-emerald-400">
            <Users className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Responsibility Gap Matrix</h3>
            <p className="text-[11px] text-slate-400">Who is responsible for providing what?</p>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden border border-white/10">
          <div className="grid grid-cols-12 bg-[#0D101D] px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            <span className="col-span-5">Activity</span>
            <span className="col-span-3 text-center">Client</span>
            <span className="col-span-3 text-center">Dev</span>
            <span className="col-span-1" />
          </div>
          <div className="divide-y divide-white/10">
            {matrix.map((row) => (
              <div key={row.id} className="grid grid-cols-12 items-center px-3 py-2.5 bg-[#151829] text-xs gap-1">
                <span className="col-span-5 text-slate-200 font-medium pr-1">{row.activity}</span>
                <div className="col-span-3 text-center">
                  <button
                    type="button"
                    disabled={readOnly}
                    onClick={() => cycleRole(row.id, 'client')}
                    className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                      row.client === 'Owner'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : row.client === 'To confirm'
                        ? 'bg-amber-500/15 text-amber-300'
                        : 'bg-white/5 text-slate-400'
                    }`}
                  >
                    {row.client}
                  </button>
                </div>
                <div className="col-span-3 text-center">
                  <button
                    type="button"
                    disabled={readOnly}
                    onClick={() => cycleRole(row.id, 'developer')}
                    className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                      row.developer === 'Owner'
                        ? 'bg-[#5B4DFB]/25 text-indigo-300'
                        : row.developer === 'To confirm'
                        ? 'bg-amber-500/15 text-amber-300'
                        : 'bg-white/5 text-slate-400'
                    }`}
                  >
                    {row.developer}
                  </button>
                </div>
                <div className="col-span-1 flex justify-end">
                  <button
                    type="button"
                    disabled={readOnly}
                    onClick={() => toggleMatrixConfirm(row.id)}
                    title={row.confirmed ? 'Confirmed' : 'Click to confirm ownership'}
                    className={row.confirmed ? 'text-emerald-400' : 'text-slate-600 hover:text-slate-300'}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="text-[11px] text-slate-400">
          Click any badge to cycle ownership (<code className="text-indigo-300">Owner / Support / To confirm</code>) so nothing is assumed.
        </p>
      </div>

      {/* Feature 5: Acceptance Criteria Builder */}
      <div className="flow-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-[#5B4DFB]/20 text-indigo-400">
            <CheckSquare className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Acceptance Criteria Builder</h3>
            <p className="text-[11px] text-slate-400">How will we know the work is finished?</p>
          </div>
        </div>

        <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
          {acceptanceGroups.length === 0 ? (
            <p className="text-xs text-slate-500 italic">Analyze a request with concrete features to generate draft acceptance checklists.</p>
          ) : (
            acceptanceGroups.map((group) => (
              <div key={group.id} className="rounded-xl bg-[#0D101D] border border-white/10 p-3.5 space-y-2">
                <div className="text-xs font-bold text-indigo-300">
                  {group.requirementTitle}{' '}
                  <span className="text-slate-500 font-normal">(&ldquo;{group.clientQuote}&rdquo;)</span>
                </div>
                <div className="space-y-1.5">
                  {group.items.map((item) => (
                    <label key={item.id} className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={() => toggleCriteriaItem(group.id, item.id)}
                        className="mt-0.5 rounded border-white/20 bg-[#151829] text-[#5B4DFB]"
                      />
                      <span className={item.checked ? 'line-through text-slate-500' : ''}>{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 p-3 text-[11px] text-amber-200">
          Proposed criteria — the user reviews and approves them. They are <strong>not client-approved</strong> until confirmed.
        </div>
      </div>

      {/* Feature 6: Decision Ledger */}
      <div className="flow-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-amber-500/15 text-amber-400">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Decision Ledger</h3>
            <p className="text-[11px] text-slate-400">Track pending &amp; confirmed decisions with date history</p>
          </div>
        </div>

        {!readOnly && (
          <form onSubmit={addDecision} className="flex gap-2">
            <input
              type="text"
              value={newDecision}
              onChange={(e) => setNewDecision(e.target.value)}
              placeholder="Add decision item..."
              className="flex-1 px-3 py-2 rounded-xl bg-[#0D101D] border border-white/10 text-xs text-white outline-none focus:border-[#5B4DFB]"
            />
            <button type="submit" className="px-3 py-2 rounded-xl bg-[#5B4DFB] text-white text-xs font-semibold">
              <Plus className="w-4 h-4" />
            </button>
          </form>
        )}

        <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
          {ledger.map((item) => (
            <div key={item.id} className="rounded-xl bg-[#0D101D] border border-white/10 p-3 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-white">{item.decision}</span>
                <button
                  type="button"
                  disabled={readOnly}
                  onClick={() => toggleDecisionStatus(item.id)}
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                    item.status === 'Confirmed'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                  }`}
                >
                  {item.status === 'Confirmed' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                  {item.status}
                </button>
              </div>
              <p className="text-[11px] text-slate-300">{item.value}</p>
              <div className="text-[10px] text-slate-500">
                Updated {item.updatedAt} • {item.history?.[item.history.length - 1]?.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
