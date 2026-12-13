import { useMemo, useState } from 'react';
import { StepBack, StepForward, RotateCcw, Play } from 'lucide-react';

interface GraphEdge {
  id: string;
  u: string;
  v: string;
  w: number;
}

const VERTICES: Record<string, { x: number; y: number }> = {
  A: { x: 80, y: 70 },
  B: { x: 220, y: 55 },
  D: { x: 140, y: 175 },
  C: { x: 315, y: 145 },
  E: { x: 390, y: 70 },
};

const EDGES: GraphEdge[] = [
  { id: 'AD', u: 'A', v: 'D', w: 7 },
  { id: 'AB', u: 'A', v: 'B', w: 3 },
  { id: 'AC', u: 'A', v: 'C', w: 5 },
  { id: 'BC', u: 'B', v: 'C', w: 6 },
  { id: 'BD', u: 'B', v: 'D', w: 4 },
  { id: 'CD', u: 'C', v: 'D', w: 8 },
  { id: 'CE', u: 'C', v: 'E', w: 6 },
  { id: 'DE', u: 'D', v: 'E', w: 7 },
];

interface MstStep {
  consideredId: string;
  accepted: boolean;
  reason: string;
  acceptedIds: string[];
  skippedIds: string[];
  totalWeight: number;
  componentsLabel: string;
}

function runKruskal(): MstStep[] {
  const sorted = [...EDGES].sort((a, b) => a.w - b.w);
  const parent = new Map<string, string>();
  Object.keys(VERTICES).forEach((v) => parent.set(v, v));

  const find = (x: string): string => {
    while (parent.get(x) !== x) x = parent.get(x)!;
    return x;
  };
  const union = (a: string, b: string) => {
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent.set(rb, ra);
  };
  const formatComponents = () => {
    const groups = new Map<string, string[]>();
    Object.keys(VERTICES).forEach((v) => {
      const r = find(v);
      groups.set(r, [...(groups.get(r) ?? []), v]);
    });
    return Array.from(groups.values())
      .map((g) => `{${g.join(',')}}`)
      .join(' ');
  };

  const steps: MstStep[] = [];
  const accepted: string[] = [];
  const skipped: string[] = [];
  let weight = 0;

  for (const e of sorted) {
    if (accepted.length === Object.keys(VERTICES).length - 1) break;
    if (find(e.u) !== find(e.v)) {
      union(e.u, e.v);
      accepted.push(e.id);
      weight += e.w;
      steps.push({
        consideredId: e.id,
        accepted: true,
        reason: `Added (${e.u},${e.v},${e.w}) — connects disjoint sets`,
        acceptedIds: [...accepted],
        skippedIds: [...skipped],
        totalWeight: weight,
        componentsLabel: formatComponents(),
      });
    } else {
      skipped.push(e.id);
      steps.push({
        consideredId: e.id,
        accepted: false,
        reason: `Skipped (${e.u},${e.v},${e.w}) — forms a cycle`,
        acceptedIds: [...accepted],
        skippedIds: [...skipped],
        totalWeight: weight,
        componentsLabel: formatComponents(),
      });
    }
  }
  return steps;
}

function runPrim(startVertex: string): MstStep[] {
  const visited = new Set<string>([startVertex]);
  const accepted: string[] = [];
  const steps: MstStep[] = [];
  let weight = 0;

  while (visited.size < Object.keys(VERTICES).length) {
    const cutEdges = EDGES.filter(
      (e) => (visited.has(e.u) && !visited.has(e.v)) || (visited.has(e.v) && !visited.has(e.u))
    ).sort((a, b) => a.w - b.w);
    const best = cutEdges[0];
    if (!best) break;
    const nextV = visited.has(best.u) ? best.v : best.u;
    visited.add(nextV);
    accepted.push(best.id);
    weight += best.w;
    steps.push({
      consideredId: best.id,
      accepted: true,
      reason: `Cut edge (${best.u},${best.v},${best.w}) adds vertex ${nextV}`,
      acceptedIds: [...accepted],
      skippedIds: [],
      totalWeight: weight,
      componentsLabel: `Tree: {${Array.from(visited).join(',')}}`,
    });
  }
  return steps;
}

export default function MstSimulator() {
  const [algo, setAlgo] = useState<'kruskal' | 'prim'>('kruskal');
  const [primStart, setPrimStart] = useState<string>('D');
  const [stepIdx, setStepIdx] = useState<number>(-1);

  const steps = useMemo(
    () => (algo === 'kruskal' ? runKruskal() : runPrim(primStart)),
    [algo, primStart]
  );

  const activeIdx = stepIdx === -1 ? steps.length - 1 : Math.min(stepIdx, steps.length - 1);
  const currentStep = steps[activeIdx];
  const acceptedSet = new Set(currentStep?.acceptedIds ?? []);
  const skippedSet = new Set(currentStep?.skippedIds ?? []);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            CO4 Q7 MST Visualizer — Kruskal vs. Prim (Start D)
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Compare Kruskal’s global edge order with Prim’s cut expansion from vertex {primStart}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => {
                setAlgo('kruskal');
                setStepIdx(-1);
              }}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                algo === 'kruskal' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Kruskal’s (Global)
            </button>
            <button
              type="button"
              onClick={() => {
                setAlgo('prim');
                setStepIdx(-1);
              }}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                algo === 'prim' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Prim’s (From {primStart})
            </button>
          </div>

          {algo === 'prim' && (
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              {Object.keys(VERTICES).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => {
                    setPrimStart(v);
                    setStepIdx(-1);
                  }}
                  className={`px-2 py-1 text-xs font-mono font-medium rounded transition-colors ${
                    primStart === v ? 'bg-blue-700 text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 rounded-lg border border-slate-200 bg-slate-50/70 p-3">
          <svg viewBox="0 0 460 225" className="w-full h-auto" role="img" aria-label="Weighted Graph MST">
            {EDGES.map((e) => {
              const p1 = VERTICES[e.u];
              const p2 = VERTICES[e.v];
              const mx = (p1.x + p2.x) / 2;
              const my = (p1.y + p2.y) / 2;
              const isAcc = acceptedSet.has(e.id);
              const isSkip = skippedSet.has(e.id);
              const isCurr = currentStep?.consideredId === e.id;

              return (
                <g key={e.id}>
                  <line
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={isAcc ? '#059669' : isCurr ? '#1D4ED8' : isSkip ? '#CBD5E1' : '#94A3B8'}
                    strokeWidth={isAcc || isCurr ? 3.5 : 1.75}
                    strokeDasharray={isSkip ? '4 4' : undefined}
                  />
                  <circle cx={mx} cy={my} r="11" fill="#FFFFFF" stroke={isAcc ? '#059669' : '#CBD5E1'} />
                  <text
                    x={mx}
                    y={my + 3.5}
                    textAnchor="middle"
                    className={`font-mono text-[11px] font-semibold tabular-nums ${
                      isAcc ? 'fill-emerald-700' : isSkip ? 'fill-slate-400' : 'fill-slate-700'
                    }`}
                  >
                    {e.w}
                  </text>
                </g>
              );
            })}

            {Object.entries(VERTICES).map(([name, pos]) => {
              const isRoot = algo === 'prim' && primStart === name;
              return (
                <g key={name}>
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r="18"
                    fill={isRoot ? '#1D4ED8' : '#0F172A'}
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                  />
                  <text
                    x={pos.x}
                    y={pos.y + 4.5}
                    textAnchor="middle"
                    className="font-mono text-xs font-semibold fill-white"
                  >
                    {name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div className="text-[11px] text-slate-500">MST Weight</div>
              <div className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                {currentStep?.totalWeight ?? 0}
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div className="text-[11px] text-slate-500">Edges Added</div>
              <div className="font-mono text-lg font-semibold text-emerald-700 tabular-nums">
                {currentStep?.acceptedIds.length ?? 0} / 4
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 p-3 space-y-1.5 text-xs">
            <div className="font-medium text-slate-900">Insertion Order So Far</div>
            <div className="font-mono text-blue-700">
              {currentStep?.acceptedIds.length
                ? currentStep.acceptedIds
                    .map((id) => {
                      const e = EDGES.find((ed) => ed.id === id)!;
                      return `(${e.u},${e.v},${e.w})`;
                    })
                    .join(' → ')
                : 'None yet'}
            </div>
            <div className="text-slate-600 pt-1 border-t border-slate-100">
              {currentStep?.componentsLabel}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStepIdx(0)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Step 1
          </button>
          <button
            type="button"
            onClick={() => setStepIdx((p) => Math.max(0, (p === -1 ? steps.length - 1 : p) - 1))}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            <StepBack className="w-3.5 h-3.5" />
            Prev
          </button>
          <button
            type="button"
            onClick={() => setStepIdx((p) => (p === -1 ? 0 : Math.min(steps.length - 1, p + 1)))}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800 whitespace-nowrap"
          >
            <StepForward className="w-3.5 h-3.5" />
            Next
          </button>
          <button
            type="button"
            onClick={() => setStepIdx(-1)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            <Play className="w-3.5 h-3.5" />
            Show Final
          </button>
        </div>

        {currentStep && (
          <p className="text-xs text-slate-600 tabular-nums">
            <span className="font-semibold text-slate-900">
              Step {activeIdx + 1}/{steps.length}:
            </span>{' '}
            {currentStep.reason}
          </p>
        )}
      </div>
    </div>
  );
}
