import { useMemo, useState } from 'react';

interface VertexPoint {
  id: string;
  x: number;
  y: number;
}

const DEFAULT_POINTS: VertexPoint[] = [
  { id: 'v1', x: 0, y: 0 },
  { id: 'v2', x: 1, y: 0 },
  { id: 'v3', x: 5, y: 0 },
  { id: 'v4', x: 5, y: 2 },
  { id: 'v5', x: 9, y: 5 },
];

export function SingleLinkageClusterLab() {
  const [points, setPoints] = useState<VertexPoint[]>(DEFAULT_POINTS);
  const [kClusters, setKClusters] = useState<number>(3);

  const { clusters, mergedEdges, spacing } = useMemo(() => {
    const edges: { u: number; v: number; d: number }[] = [];
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const dx = points[i].x - points[j].x;
        const dy = points[i].y - points[j].y;
        edges.push({ u: i, v: j, d: Math.hypot(dx, dy) });
      }
    }
    edges.sort((a, b) => a.d - b.d);

    const parent = points.map((_, idx) => idx);
    const find = (a: number): number => (parent[a] === a ? a : (parent[a] = find(parent[a])));

    let count = points.length;
    const picked: { u: number; v: number; d: number }[] = [];
    let nextSpacing = 0;

    for (const e of edges) {
      const ru = find(e.u);
      const rv = find(e.v);
      if (ru !== rv) {
        if (count > kClusters) {
          parent[rv] = ru;
          picked.push(e);
          count--;
        } else {
          nextSpacing = e.d;
          break;
        }
      }
    }

    const groupMap = new Map<number, string[]>();
    points.forEach((p, idx) => {
      const r = find(idx);
      groupMap.set(r, [...(groupMap.get(r) ?? []), p.id]);
    });

    return {
      clusters: Array.from(groupMap.values()),
      mergedEdges: picked,
      spacing: nextSpacing,
    };
  }, [points, kClusters]);

  const updateCoord = (idx: number, axis: 'x' | 'y', val: number) => {
    if (Number.isNaN(val)) return;
    setPoints((prev) => prev.map((p, i) => (i === idx ? { ...p, [axis]: val } : p)));
  };

  const maxX = Math.max(10, ...points.map((p) => p.x + 1));
  const maxY = Math.max(6, ...points.map((p) => p.y + 1));
  const minX = Math.min(0, ...points.map((p) => p.x - 1));
  const minY = Math.min(0, ...points.map((p) => p.y - 1));

  const mapX = (x: number) => 30 + ((x - minX) / (maxX - minX)) * 300;
  const mapY = (y: number) => 170 - ((y - minY) / (maxY - minY)) * 140;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            CO4 Q13 Interactive 5-Vertex Single-Linkage Clustering
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Edit any vertex coordinates to recompute Kruskal single-linkage merges for K clusters
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
          {[2, 3, 4].map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKClusters(k)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                kClusters === k ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              K = {k}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-6 rounded-lg border border-slate-200 bg-slate-50/70 p-3">
          <svg viewBox="0 0 360 200" className="w-full h-auto" role="img" aria-label="2D Euclidean Clustering">
            {mergedEdges.map((e, i) => (
              <g key={i}>
                <line
                  x1={mapX(points[e.u].x)}
                  y1={mapY(points[e.u].y)}
                  x2={mapX(points[e.v].x)}
                  y2={mapY(points[e.v].y)}
                  stroke="#059669"
                  strokeWidth="2.5"
                />
                <text
                  x={(mapX(points[e.u].x) + mapX(points[e.v].x)) / 2}
                  y={(mapY(points[e.u].y) + mapY(points[e.v].y)) / 2 - 6}
                  textAnchor="middle"
                  className="font-mono text-[10px] font-semibold fill-emerald-700"
                >
                  {e.d.toFixed(2)}
                </text>
              </g>
            ))}

            {points.map((p) => (
              <g key={p.id}>
                <circle cx={mapX(p.x)} cy={mapY(p.y)} r="13" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="2" />
                <text
                  x={mapX(p.x)}
                  y={mapY(p.y) + 3.5}
                  textAnchor="middle"
                  className="font-mono text-[10px] font-semibold fill-white"
                >
                  {p.id}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="lg:col-span-6 space-y-3">
          <div className="grid grid-cols-5 gap-2">
            {points.map((p, idx) => (
              <div key={p.id} className="rounded-lg border border-slate-200 p-2 text-xs space-y-1">
                <div className="font-mono font-semibold text-slate-900">{p.id}</div>
                <label className="block text-[10px] text-slate-500">
                  x
                  <input
                    type="number"
                    value={p.x}
                    onChange={(e) => updateCoord(idx, 'x', Number(e.target.value))}
                    className="w-full mt-0.5 px-1.5 py-0.5 rounded border border-slate-300 font-mono text-xs tabular-nums"
                  />
                </label>
                <label className="block text-[10px] text-slate-500">
                  y
                  <input
                    type="number"
                    value={p.y}
                    onChange={(e) => updateCoord(idx, 'y', Number(e.target.value))}
                    className="w-full mt-0.5 px-1.5 py-0.5 rounded border border-slate-300 font-mono text-xs tabular-nums"
                  />
                </label>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs space-y-1.5">
            <div className="font-semibold text-slate-900">
              Resulting {kClusters} Clusters (after {5 - kClusters} merges):
            </div>
            <div className="font-mono text-blue-700">
              {clusters.map((g) => `{${g.join(', ')}}`).join('  ·  ')}
            </div>
            <div className="text-slate-600 tabular-nums">
              Inter-cluster spacing (next shortest cross-edge): <strong className="text-slate-900">{spacing.toFixed(2)}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface JobItem {
  id: string;
  t: number;
  d: number;
}

const DEFAULT_JOBS: JobItem[] = [
  { id: 'J1', t: 3, d: 6 },
  { id: 'J2', t: 2, d: 8 },
  { id: 'J3', t: 4, d: 9 },
  { id: 'J4', t: 1, d: 15 },
  { id: 'J5', t: 5, d: 12 },
  { id: 'J6', t: 2, d: 20 },
  { id: 'J7', t: 6, d: 22 },
  { id: 'J8', t: 3, d: 25 },
  { id: 'J9', t: 4, d: 30 },
  { id: 'J10', t: 2, d: 28 },
];

function evaluateRule(jobs: JobItem[], rule: 'edf' | 'spt' | 'slack') {
  const ordered = [...jobs].sort((a, b) => {
    if (rule === 'edf') return a.d - b.d || a.t - b.t;
    if (rule === 'spt') return a.t - b.t || a.d - b.d;
    return a.d - a.t - (b.d - b.t) || a.d - b.d;
  });
  let time = 0;
  let maxL = 0;
  const rows = ordered.map((j) => {
    time += j.t;
    const lateness = Math.max(0, time - j.d);
    maxL = Math.max(maxL, lateness);
    return { ...j, finish: time, lateness };
  });
  return { maxL, rows };
}

export function LatenessComparatorLab() {
  const [jobs, setJobs] = useState<JobItem[]>(DEFAULT_JOBS);
  const [rule, setRule] = useState<'edf' | 'spt' | 'slack'>('edf');

  const edf = useMemo(() => evaluateRule(jobs, 'edf'), [jobs]);
  const spt = useMemo(() => evaluateRule(jobs, 'spt'), [jobs]);
  const slack = useMemo(() => evaluateRule(jobs, 'slack'), [jobs]);

  const active = rule === 'edf' ? edf : rule === 'spt' ? spt : slack;

  const updateJob = (idx: number, field: 't' | 'd', val: number) => {
    if (Number.isNaN(val) || val < 0) return;
    setJobs((prev) => prev.map((j, i) => (i === idx ? { ...j, [field]: val } : j)));
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            CO4 Q14 Interactive 10-Job Lateness Calculator
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Edit any processing time tⱼ or deadline dⱼ to compare L_max across greedy rules
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
          {(
            [
              ['edf', `EDF (L_max=${edf.maxL})`],
              ['spt', `SPT (L_max=${spt.maxL})`],
              ['slack', `Slack (L_max=${slack.maxL})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setRule(key)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap tabular-nums ${
                rule === key ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full text-xs text-left">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
            <tr>
              <th className="py-2 px-3 font-medium">Order</th>
              <th className="py-2 px-3 font-medium">Job</th>
              <th className="py-2 px-3 font-medium">Proc. Time (tⱼ)</th>
              <th className="py-2 px-3 font-medium">Deadline (dⱼ)</th>
              <th className="py-2 px-3 font-medium text-right">Finish (fⱼ)</th>
              <th className="py-2 px-3 font-medium text-right">Lateness max(0, fⱼ−dⱼ)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 tabular-nums">
            {active.rows.map((r, pos) => {
              const origIdx = jobs.findIndex((j) => j.id === r.id);
              return (
                <tr key={r.id}>
                  <td className="py-1.5 px-3 font-mono text-slate-500">#{pos + 1}</td>
                  <td className="py-1.5 px-3 font-mono font-semibold text-slate-900">{r.id}</td>
                  <td className="py-1.5 px-3">
                    <input
                      type="number"
                      min={1}
                      value={jobs[origIdx].t}
                      onChange={(e) => updateJob(origIdx, 't', Number(e.target.value))}
                      className="w-16 px-2 py-0.5 rounded border border-slate-300 font-mono text-xs tabular-nums"
                    />
                  </td>
                  <td className="py-1.5 px-3">
                    <input
                      type="number"
                      min={1}
                      value={jobs[origIdx].d}
                      onChange={(e) => updateJob(origIdx, 'd', Number(e.target.value))}
                      className="w-16 px-2 py-0.5 rounded border border-slate-300 font-mono text-xs tabular-nums"
                    />
                  </td>
                  <td className="py-1.5 px-3 font-mono text-right text-slate-700">{r.finish}</td>
                  <td
                    className={`py-1.5 px-3 font-mono text-right font-semibold ${
                      r.lateness === active.maxL && r.lateness > 0
                        ? 'text-amber-700'
                        : 'text-slate-700'
                    }`}
                  >
                    {r.lateness}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
