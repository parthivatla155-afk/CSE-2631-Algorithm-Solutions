import { useMemo, useState } from 'react';

interface HNode {
  id: string;
  label: string;
  weight: number;
  left?: HNode;
  right?: HNode;
  isLeaf: boolean;
}

interface PresetDef {
  label: string;
  items: { char: string; freq: number }[];
  fixedBits: number;
}

const HUFFMAN_PRESETS: Record<'q4' | 'q9' | 'q15', PresetDef> = {
  q4: {
    label: 'CO4 Q4–Q6 (a,e,i,o,u,s,t)',
    items: [
      { char: 'a', freq: 10 },
      { char: 'e', freq: 15 },
      { char: 'i', freq: 12 },
      { char: 'o', freq: 3 },
      { char: 'u', freq: 4 },
      { char: 's', freq: 13 },
      { char: 't', freq: 1 },
    ],
    fixedBits: 3,
  },
  q9: {
    label: 'CO4 Q9 (10 Skewed)',
    items: [
      { char: 'A', freq: 1 },
      { char: 'B', freq: 1 },
      { char: 'C', freq: 2 },
      { char: 'D', freq: 4 },
      { char: 'E', freq: 8 },
      { char: 'F', freq: 16 },
      { char: 'G', freq: 32 },
      { char: 'H', freq: 64 },
      { char: 'I', freq: 128 },
      { char: 'J', freq: 256 },
    ],
    fixedBits: 4,
  },
  q15: {
    label: 'CO4 Q15 (Probabilities)',
    items: [
      { char: 'S1', freq: 0.19 },
      { char: 'S2', freq: 0.23 },
      { char: 'S3', freq: 0.03 },
      { char: 'S4', freq: 0.45 },
      { char: 'S5', freq: 0.05 },
      { char: 'S6', freq: 0.05 },
    ],
    fixedBits: 3,
  },
};

function buildHuffman(items: { char: string; freq: number }[]) {
  let queue: HNode[] = items.map((it, idx) => ({
    id: `leaf-${idx}`,
    label: it.char,
    weight: it.freq,
    isLeaf: true,
  }));

  let internalIdx = 1;
  while (queue.length > 1) {
    queue.sort((a, b) => a.weight - b.weight || (a.isLeaf ? -1 : 1));
    const left = queue.shift()!;
    const right = queue.shift()!;
    const sum = Number((left.weight + right.weight).toFixed(4));
    queue.push({
      id: `int-${internalIdx}`,
      label: `N${internalIdx}`,
      weight: sum,
      left,
      right,
      isLeaf: false,
    });
    internalIdx++;
  }

  const root = queue[0];
  const codes: { char: string; freq: number; code: string; length: number }[] = [];

  function walk(node: HNode, prefix: string) {
    if (node.isLeaf) {
      codes.push({
        char: node.label,
        freq: node.weight,
        code: prefix || '0',
        length: Math.max(1, prefix.length),
      });
      return;
    }
    if (node.left) walk(node.left, prefix + '0');
    if (node.right) walk(node.right, prefix + '1');
  }
  if (root) walk(root, '');
  codes.sort((a, b) => b.freq - a.freq);
  return { root, codes };
}

interface PositionedNode {
  node: HNode;
  x: number;
  y: number;
  parentX?: number;
  parentY?: number;
  edgeLabel?: '0' | '1';
}

function layoutTree(root: HNode): { nodes: PositionedNode[]; width: number; height: number } {
  let leafOrder = 0;
  const xMap = new Map<string, number>();
  const depthMap = new Map<string, number>();
  let maxDepth = 0;

  function assignX(n: HNode, depth: number): number {
    depthMap.set(n.id, depth);
    maxDepth = Math.max(maxDepth, depth);
    if (n.isLeaf) {
      const x = leafOrder * 74 + 44;
      leafOrder++;
      xMap.set(n.id, x);
      return x;
    }
    const lx = n.left ? assignX(n.left, depth + 1) : 0;
    const rx = n.right ? assignX(n.right, depth + 1) : lx;
    const x = (lx + rx) / 2;
    xMap.set(n.id, x);
    return x;
  }

  assignX(root, 0);
  const nodes: PositionedNode[] = [];
  const levelH = 56;

  function collect(n: HNode, parentX?: number, parentY?: number, edgeLabel?: '0' | '1') {
    const x = xMap.get(n.id) ?? 0;
    const y = (depthMap.get(n.id) ?? 0) * levelH + 34;
    nodes.push({ node: n, x, y, parentX, parentY, edgeLabel });
    if (n.left) collect(n.left, x, y, '0');
    if (n.right) collect(n.right, x, y, '1');
  }
  collect(root);

  return {
    nodes,
    width: Math.max(460, leafOrder * 74 + 32),
    height: (maxDepth + 1) * levelH + 32,
  };
}

export default function HuffmanSimulator({
  defaultPreset = 'q4',
}: {
  defaultPreset?: 'q4' | 'q9' | 'q15';
}) {
  const [preset, setPreset] = useState<'q4' | 'q9' | 'q15'>(defaultPreset);
  const current = HUFFMAN_PRESETS[preset];

  const { root, codes } = useMemo(() => buildHuffman(current.items), [current]);
  const layout = useMemo(() => (root ? layoutTree(root) : null), [root]);

  const totalFreq = codes.reduce((acc, c) => acc + c.freq, 0);
  const weightedSum = codes.reduce((acc, c) => acc + c.freq * c.length, 0);
  const avgBits = totalFreq > 0 ? weightedSum / totalFreq : 0;
  const savedPct = ((current.fixedBits - avgBits) / current.fixedBits) * 100;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">Huffman Tree & Prefix Code Builder</h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Left branch = 0 · Right branch = 1 · Weighted path minimization
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
          {(['q4', 'q9', 'q15'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setPreset(key)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                preset === key
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {HUFFMAN_PRESETS[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* SVG Tree */}
        <div className="lg:col-span-7 rounded-lg border border-slate-200 bg-slate-50/70 p-3 overflow-x-auto">
          {layout && (
            <svg
              viewBox={`0 0 ${layout.width} ${layout.height}`}
              className="w-full h-auto min-w-[440px]"
              role="img"
              aria-label="Huffman Binary Tree"
            >
              {layout.nodes.map((pn) =>
                pn.parentX !== undefined && pn.parentY !== undefined ? (
                  <g key={`edge-${pn.node.id}`}>
                    <line
                      x1={pn.parentX}
                      y1={pn.parentY}
                      x2={pn.x}
                      y2={pn.y}
                      stroke="#94A3B8"
                      strokeWidth="1.5"
                    />
                    <rect
                      x={(pn.parentX + pn.x) / 2 - 8}
                      y={(pn.parentY + pn.y) / 2 - 9}
                      width="16"
                      height="16"
                      rx="4"
                      fill="#FFFFFF"
                      stroke="#CBD5E1"
                    />
                    <text
                      x={(pn.parentX + pn.x) / 2}
                      y={(pn.parentY + pn.y) / 2 + 3}
                      textAnchor="middle"
                      className="font-mono text-[10px] font-semibold fill-blue-700"
                    >
                      {pn.edgeLabel}
                    </text>
                  </g>
                ) : null
              )}

              {layout.nodes.map((pn) => (
                <g key={pn.node.id}>
                  {pn.node.isLeaf ? (
                    <>
                      <rect
                        x={pn.x - 24}
                        y={pn.y - 16}
                        width="48"
                        height="32"
                        rx="6"
                        fill="#1D4ED8"
                      />
                      <text
                        x={pn.x}
                        y={pn.y - 1}
                        textAnchor="middle"
                        className="font-mono text-[11px] font-semibold fill-white"
                      >
                        {pn.node.label}
                      </text>
                      <text
                        x={pn.x}
                        y={pn.y + 11}
                        textAnchor="middle"
                        className="font-mono text-[9px] fill-blue-100 tabular-nums"
                      >
                        {pn.node.weight}
                      </text>
                    </>
                  ) : (
                    <>
                      <circle
                        cx={pn.x}
                        cy={pn.y}
                        r="16"
                        fill="#FFFFFF"
                        stroke="#475569"
                        strokeWidth="1.5"
                      />
                      <text
                        x={pn.x}
                        y={pn.y + 3.5}
                        textAnchor="middle"
                        className="font-mono text-[10px] font-semibold fill-slate-800 tabular-nums"
                      >
                        {pn.node.weight}
                      </text>
                    </>
                  )}
                </g>
              ))}
            </svg>
          )}
        </div>

        {/* Code Table + Metrics */}
        <div className="lg:col-span-5 space-y-3">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
              <div className="text-[11px] text-slate-500">Avg Bits</div>
              <div className="font-mono text-sm font-semibold text-slate-900 tabular-nums mt-0.5">
                {avgBits.toFixed(4)}
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
              <div className="text-[11px] text-slate-500">Fixed Length</div>
              <div className="font-mono text-sm font-semibold text-slate-900 tabular-nums mt-0.5">
                {current.fixedBits} bits
              </div>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-2.5">
              <div className="text-[11px] text-emerald-700">Saved</div>
              <div className="font-mono text-sm font-semibold text-emerald-800 tabular-nums mt-0.5">
                {savedPct.toFixed(2)}%
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 overflow-hidden">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="py-2 px-3 font-medium">Char</th>
                  <th className="py-2 px-3 font-medium">Freq</th>
                  <th className="py-2 px-3 font-medium">Prefix Code</th>
                  <th className="py-2 px-3 font-medium text-right">Len</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {codes.map((row) => (
                  <tr key={row.char}>
                    <td className="py-1.5 px-3 font-mono font-semibold text-slate-900">{row.char}</td>
                    <td className="py-1.5 px-3 font-mono text-slate-600">{row.freq}</td>
                    <td className="py-1.5 px-3 font-mono text-blue-700 font-medium">{row.code}</td>
                    <td className="py-1.5 px-3 font-mono text-slate-600 text-right">{row.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
