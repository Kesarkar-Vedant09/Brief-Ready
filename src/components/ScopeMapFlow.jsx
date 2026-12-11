import React, { useMemo, useState } from 'react';
import { ReactFlow, Background, Controls } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { CheckCircle2, Clock, Ban, ArrowRight, Plus, Info } from 'lucide-react';

export default function ScopeMapFlow({ project, onUpdateScopeItems, readOnly = false }) {
  const [viewMode, setViewMode] = useState('board'); // 'board' | 'graph'
  const [newItemTitle, setNewItemTitle] = useState('');
  const [newItemBucket, setNewItemBucket] = useState('IN_SCOPE');

  const items = project?.scopeItems || [];

  const inScope = items.filter((i) => i.bucket === 'IN_SCOPE');
  const pending = items.filter((i) => i.bucket === 'PENDING');
  const notAgreed = items.filter((i) => i.bucket === 'NOT_AGREED');

  const moveBucket = (itemId, targetBucket) => {
    if (readOnly) return;
    const statusMap = {
      IN_SCOPE: 'CONFIRMED',
      PENDING: 'UNCLEAR',
      NOT_AGREED: 'NOT_AGREED',
    };
    const updated = items.map((it) =>
      it.id === itemId ? { ...it, bucket: targetBucket, status: statusMap[targetBucket] } : it
    );
    onUpdateScopeItems(updated);
  };

  const addCustomScopeItem = (e) => {
    e.preventDefault();
    if (!newItemTitle.trim() || readOnly) return;
    const statusMap = { IN_SCOPE: 'CONFIRMED', PENDING: 'UNCLEAR', NOT_AGREED: 'NOT_AGREED' };
    const next = [
      ...items,
      {
        id: `scope-custom-${Date.now()}`,
        title: newItemTitle.trim(),
        bucket: newItemBucket,
        status: statusMap[newItemBucket],
        quote: newItemBucket === 'IN_SCOPE' ? 'Added by freelancer review' : null,
        note: 'Manually added to Project Scope Map',
      },
    ];
    onUpdateScopeItems(next);
    setNewItemTitle('');
  };

  // Build React Flow nodes & edges dynamically from scope items
  const { nodes, edges } = useMemo(() => {
    const builtNodes = [
      {
        id: 'root-request',
        position: { x: 20, y: 170 },
        data: {
          label: (
            <div className="text-left">
              <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 mb-1">
                Client Request
              </div>
              <div className="text-xs text-white line-clamp-3">
                &ldquo;{project?.originalQuote || 'Pasted request'}&rdquo;
              </div>
            </div>
          ),
        },
        style: {
          background: '#1B1F36',
          border: '1.5px solid #5B4DFB',
          borderRadius: 14,
          padding: 12,
          width: 220,
          color: '#fff',
        },
      },
    ];

    const builtEdges = [];
    const buckets = [
      { key: 'IN_SCOPE', label: 'IN SCOPE', list: inScope, x: 320, baseY: 20, color: '#10B981', bg: 'rgba(16,185,129,0.12)' },
      { key: 'PENDING', label: 'PENDING', list: pending, x: 600, baseY: 20, color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
      { key: 'NOT_AGREED', label: 'NOT AGREED', list: notAgreed, x: 880, baseY: 20, color: '#94A3B8', bg: 'rgba(148,163,184,0.12)' },
    ];

    buckets.forEach((b) => {
      const headerId = `col-${b.key}`;
      builtNodes.push({
        id: headerId,
        position: { x: b.x, y: b.baseY },
        data: { label: `${b.label} (${b.list.length})` },
        style: {
          background: b.bg,
          border: `1.5px solid ${b.color}`,
          color: b.color,
          fontWeight: 700,
          fontSize: 12,
          borderRadius: 10,
          width: 220,
          textAlign: 'center',
        },
      });
      builtEdges.push({
        id: `e-root-${b.key}`,
        source: 'root-request',
        target: headerId,
        animated: b.key === 'PENDING',
        style: { stroke: b.color },
      });

      b.list.slice(0, 5).forEach((item, idx) => {
        const nId = item.id;
        builtNodes.push({
          id: nId,
          position: { x: b.x, y: b.baseY + 70 + idx * 78 },
          data: {
            label: (
              <div className="text-left">
                <div className="text-xs font-semibold text-white">{item.title}</div>
                {item.quote && (
                  <div className="text-[10px] text-slate-400 truncate mt-0.5">
                    Quote: &ldquo;{item.quote}&rdquo;
                  </div>
                )}
              </div>
            ),
          },
          style: {
            background: '#131626',
            border: `1px solid ${b.color}66`,
            borderRadius: 10,
            padding: 8,
            width: 220,
          },
        });
        builtEdges.push({
          id: `e-${headerId}-${nId}`,
          source: headerId,
          target: nId,
          style: { stroke: `${b.color}88` },
        });
      });
    });

    return { nodes: builtNodes, edges: builtEdges };
  }, [project?.originalQuote, inScope, pending, notAgreed]);

  const columns = [
    {
      key: 'IN_SCOPE',
      title: 'IN SCOPE',
      subtitle: 'Explicitly requested work',
      icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" />,
      border: 'border-emerald-500/35',
      headerBg: 'bg-emerald-500/15 text-emerald-300',
      list: inScope,
    },
    {
      key: 'PENDING',
      title: 'PENDING',
      subtitle: 'Needs clarification',
      icon: <Clock className="w-4 h-4 text-amber-400" />,
      border: 'border-amber-500/35',
      headerBg: 'bg-amber-500/15 text-amber-300',
      list: pending,
    },
    {
      key: 'NOT_AGREED',
      title: 'NOT AGREED',
      subtitle: 'Not in agreed scope',
      icon: <Ban className="w-4 h-4 text-slate-400" />,
      border: 'border-slate-500/35',
      headerBg: 'bg-slate-500/15 text-slate-300',
      list: notAgreed,
    },
  ];

  return (
    <div className="flow-card rounded-2xl p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-white">Interactive Project Scope Map</h3>
          <p className="text-xs text-slate-400">
            Three visual boundaries separating what is agreed from what needs clarification or is outside scope.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-[#0B0D17] border border-white/10 self-start">
          <button
            type="button"
            onClick={() => setViewMode('board')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              viewMode === 'board' ? 'flow-pill-active' : 'text-slate-400 hover:text-white'
            }`}
          >
            Boundary Board
          </button>
          <button
            type="button"
            onClick={() => setViewMode('graph')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              viewMode === 'graph' ? 'flow-pill-active' : 'text-slate-400 hover:text-white'
            }`}
          >
            React Flow Graph
          </button>
        </div>
      </div>

      {!readOnly && (
        <form onSubmit={addCustomScopeItem} className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={newItemTitle}
            onChange={(e) => setNewItemTitle(e.target.value)}
            placeholder="Add scope boundary item (e.g. Multi-currency pricing)..."
            className="flex-1 px-4 py-2 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white focus:border-[#5B4DFB] outline-none"
          />
          <select
            value={newItemBucket}
            onChange={(e) => setNewItemBucket(e.target.value)}
            className="px-3 py-2 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-slate-200 outline-none"
          >
            <option value="IN_SCOPE">In Scope</option>
            <option value="PENDING">Pending</option>
            <option value="NOT_AGREED">Not Agreed</option>
          </select>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-[#5B4DFB] hover:bg-[#6D60FF] text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Add Item
          </button>
        </form>
      )}

      {viewMode === 'board' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {columns.map((col) => (
            <div key={col.key} className={`rounded-2xl bg-[#0D101D] border ${col.border} p-4 flex flex-col`}>
              <div className={`px-3 py-2 rounded-xl ${col.headerBg} flex items-center justify-between mb-3`}>
                <div className="flex items-center gap-2 font-bold text-xs tracking-wide">
                  {col.icon}
                  {col.title}
                </div>
                <span className="text-xs font-bold">{col.list.length}</span>
              </div>
              <p className="text-[11px] text-slate-400 mb-3 px-1">{col.subtitle}</p>

              <div className="space-y-2.5 flex-1">
                {col.list.length === 0 ? (
                  <div className="text-xs text-slate-500 italic p-3 rounded-xl border border-dashed border-white/10 text-center">
                    No items in {col.title.toLowerCase()}
                  </div>
                ) : (
                  col.list.map((item) => (
                    <div key={item.id} className="p-3 rounded-xl bg-[#161A2C] border border-white/10 space-y-2">
                      <div className="text-sm font-semibold text-white">{item.title}</div>
                      {item.quote && (
                        <div className="text-[11px] text-indigo-300 bg-[#5B4DFB]/10 px-2 py-1 rounded-md border border-[#5B4DFB]/20">
                          Evidence: &ldquo;{item.quote}&rdquo;
                        </div>
                      )}
                      {item.note && <div className="text-[11px] text-slate-400">{item.note}</div>}

                      {!readOnly && (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {col.key !== 'IN_SCOPE' && (
                            <button
                              type="button"
                              onClick={() => moveBucket(item.id, 'IN_SCOPE')}
                              className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 inline-flex items-center gap-1"
                            >
                              <ArrowRight className="w-2.5 h-2.5" /> In Scope
                            </button>
                          )}
                          {col.key !== 'PENDING' && (
                            <button
                              type="button"
                              onClick={() => moveBucket(item.id, 'PENDING')}
                              className="text-[10px] px-2 py-0.5 rounded-md bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 inline-flex items-center gap-1"
                            >
                              <ArrowRight className="w-2.5 h-2.5" /> Pending
                            </button>
                          )}
                          {col.key !== 'NOT_AGREED' && (
                            <button
                              type="button"
                              onClick={() => moveBucket(item.id, 'NOT_AGREED')}
                              className="text-[10px] px-2 py-0.5 rounded-md bg-slate-500/20 hover:bg-slate-500/30 text-slate-300 inline-flex items-center gap-1"
                            >
                              <ArrowRight className="w-2.5 h-2.5" /> Not Agreed
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="h-[440px] rounded-2xl overflow-hidden border border-white/10 bg-[#0B0E1A]">
          <ReactFlow nodes={nodes} edges={edges} fitView>
            <Background color="#262B45" gap={18} />
            <Controls />
          </ReactFlow>
        </div>
      )}

      <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 px-4 py-3 flex items-start gap-2.5 text-xs text-amber-200">
        <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <span>
          <strong>Important:</strong> <em>Not Agreed</em> does not mean the client rejected it. It means the item has not been established as part of the agreed project scope.
        </span>
      </div>
    </div>
  );
}
