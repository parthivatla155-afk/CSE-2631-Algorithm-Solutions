import { useMemo, useState } from 'react';

export function KaratsubaLab() {
  const [aBin, setABin] = useState('1011');
  const [bBin, setBBin] = useState('1100');

  const calc = useMemo(() => {
    const cleanA = aBin.replace(/[^01]/g, '') || '0';
    const cleanB = bBin.replace(/[^01]/g, '') || '0';
    const len = Math.max(cleanA.length, cleanB.length, 2);
    const n = len % 2 === 0 ? len : len + 1;
    const m = n / 2;
    const pa = cleanA.padStart(n, '0');
    const pb = cleanB.padStart(n, '0');

    const a1Str = pa.slice(0, m);
    const a0Str = pa.slice(m);
    const b1Str = pb.slice(0, m);
    const b0Str = pb.slice(m);

    const a1 = parseInt(a1Str, 2);
    const a0 = parseInt(a0Str, 2);
    const b1 = parseInt(b1Str, 2);
    const b0 = parseInt(b0Str, 2);

    const p1 = a1 * b1;
    const p2 = a0 * b0;
    const p3 = (a1 + a0) * (b1 + b0);
    const mid = p3 - p1 - p2;
    const product = p1 * 2 ** n + mid * 2 ** m + p2;

    return {
      n,
      m,
      pa,
      pb,
      a1Str,
      a0Str,
      b1Str,
      b0Str,
      a1,
      a0,
      b1,
      b0,
      p1,
      p2,
      p3,
      mid,
      product,
    };
  }, [aBin, bBin]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            CO5 Q4 Karatsuba Binary Division & Combination Explorer
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Enter any binary integers to trace the 3 recursive subproducts and bit-shifts
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <label className="flex items-center gap-1.5">
            <span className="font-mono text-slate-600">a =</span>
            <input
              type="text"
              value={aBin}
              onChange={(e) => setABin(e.target.value.replace(/[^01]/g, '').slice(0, 8))}
              className="w-24 px-2 py-1 rounded border border-slate-300 font-mono tabular-nums"
            />
          </label>
          <label className="flex items-center gap-1.5">
            <span className="font-mono text-slate-600">b =</span>
            <input
              type="text"
              value={bBin}
              onChange={(e) => setBBin(e.target.value.replace(/[^01]/g, '').slice(0, 8))}
              className="w-24 px-2 py-1 rounded border border-slate-300 font-mono tabular-nums"
            />
          </label>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1">
          <div className="font-semibold text-slate-900">1. Divide (m = {calc.m} bits)</div>
          <div className="font-mono text-slate-700 tabular-nums">
            a₁={calc.a1Str}₂ ({calc.a1}) · a₀={calc.a0Str}₂ ({calc.a0})
          </div>
          <div className="font-mono text-slate-700 tabular-nums">
            b₁={calc.b1Str}₂ ({calc.b1}) · b₀={calc.b0Str}₂ ({calc.b0})
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1">
          <div className="font-semibold text-slate-900">2. Three Subproducts</div>
          <div className="font-mono text-blue-700 tabular-nums">P₁ = a₁b₁ = {calc.p1.toString(2)}₂ ({calc.p1})</div>
          <div className="font-mono text-blue-700 tabular-nums">P₂ = a₀b₀ = {calc.p2.toString(2)}₂ ({calc.p2})</div>
          <div className="font-mono text-blue-700 tabular-nums">P₃ = (a₁+a₀)(b₁+b₀) = {calc.p3.toString(2)}₂ ({calc.p3})</div>
        </div>

        <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 space-y-1">
          <div className="font-semibold text-emerald-900">3. Combine</div>
          <div className="font-mono text-emerald-800 tabular-nums">
            M = P₃ − P₁ − P₂ = {calc.mid.toString(2)}₂ ({calc.mid})
          </div>
          <div className="font-mono font-semibold text-emerald-950 tabular-nums pt-1">
            Product = {calc.product.toString(2)}₂ ({calc.product})
          </div>
        </div>
      </div>
    </div>
  );
}

const INV_PRESETS = {
  q2: { label: 'CO5 Q2 (k=3)', arr: [36, 23, 44, 7, 11, 20, 34, 10], k: 3 },
  q8: { label: 'CO5 Q8 (k=2)', arr: [55, 38, 32, 21, 10], k: 2 },
  q16: { label: 'CO5 Q16 (k=1)', arr: [12, 3, 20, 7, 5, 16, 4, 10, 8], k: 1 },
};

export function InversionsLab({ defaultPreset = 'q2' }: { defaultPreset?: 'q2' | 'q8' | 'q16' }) {
  const [preset, setPreset] = useState<'q2' | 'q8' | 'q16'>(defaultPreset);
  const cfg = INV_PRESETS[preset];

  const pairs = useMemo(() => {
    const res: { i: number; j: number; ai: number; aj: number }[] = [];
    for (let i = 0; i < cfg.arr.length; i++) {
      for (let j = i + 1; j < cfg.arr.length; j++) {
        if (cfg.arr[i] > cfg.k * cfg.arr[j]) {
          res.push({ i, j, ai: cfg.arr[i], aj: cfg.arr[j] });
        }
      }
    }
    return res;
  }, [cfg]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            Inversion Inspector — Condition: A[i] &gt; {cfg.k === 1 ? 'A[j]' : `${cfg.k}·A[j]`} (i &lt; j)
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Inspect every qualifying pair across the array
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
          {(['q2', 'q8', 'q16'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setPreset(key)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                preset === key ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {INV_PRESETS[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {cfg.arr.map((val, idx) => (
          <div key={idx} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-center">
            <div className="text-[10px] font-mono text-slate-400">i={idx}</div>
            <div className="font-mono text-sm font-semibold text-slate-900 tabular-nums">{val}</div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50/70 p-3">
        <div className="text-xs font-semibold text-slate-900 mb-2 tabular-nums">
          Total Qualifying Pairs: {pairs.length}
        </div>
        <div className="flex flex-wrap gap-2">
          {pairs.map((p, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-md border border-blue-200 bg-white font-mono text-xs text-blue-800 tabular-nums"
            >
              ({p.ai}, {p.aj})
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ClosestPairProofLab() {
  const [highlightCol, setHighlightCol] = useState<'left' | 'right' | 'both'>('both');

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            CO5 Q10 Strip Packing Proof Diagram (|j − i| ≤ 15)
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            16 squares of size (d/2) × (d/2) around line L — at most 1 point per square
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
          {(['both', 'left', 'right'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setHighlightCol(mode)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors capitalize ${
                highlightCol === mode ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {mode === 'both' ? 'All 16 Boxes' : `${mode} Side (8)`}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-6 rounded-lg border border-slate-200 bg-slate-50/70 p-3">
          <svg viewBox="0 0 260 240" className="w-full max-w-[260px] mx-auto h-auto" role="img" aria-label="16 square grid proof">
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3].map((col) => {
                const isLeft = col < 2;
                const active =
                  highlightCol === 'both' ||
                  (highlightCol === 'left' && isLeft) ||
                  (highlightCol === 'right' && !isLeft);
                return (
                  <rect
                    key={`${row}-${col}`}
                    x={50 + col * 40}
                    y={30 + row * 40}
                    width="40"
                    height="40"
                    fill={active ? (isLeft ? '#DBEAFE' : '#D1FAE5') : '#F1F5F9'}
                    stroke="#94A3B8"
                    strokeWidth="1"
                  />
                );
              })
            )}
            {/* Vertical dividing line L */}
            <line x1="130" y1="15" x2="130" y2="205" stroke="#0F172A" strokeWidth="2.5" />
            <text x="130" y="12" textAnchor="middle" className="font-mono text-[11px] font-bold fill-slate-900">
              Line L
            </text>
            {/* Sample points pi and pj */}
            <circle cx="108" cy="128" r="5" fill="#1D4ED8" />
            <text x="96" y="124" className="font-mono text-[10px] font-semibold fill-blue-900">pᵢ</text>
            <circle cx="152" cy="108" r="5" fill="#059669" />
            <text x="160" y="106" className="font-mono text-[10px] font-semibold fill-emerald-900">pⱼ</text>
            {/* Dimension annotations */}
            <text x="70" y="210" textAnchor="middle" className="font-mono text-[10px] fill-slate-600">d/2</text>
            <text x="110" y="210" textAnchor="middle" className="font-mono text-[10px] fill-slate-600">d/2</text>
            <text x="150" y="210" textAnchor="middle" className="font-mono text-[10px] fill-slate-600">d/2</text>
            <text x="190" y="210" textAnchor="middle" className="font-mono text-[10px] fill-slate-600">d/2</text>
            <text x="26" y="90" textAnchor="middle" className="font-mono text-[10px] fill-slate-600">2d</text>
          </svg>
        </div>

        <div className="md:col-span-6 space-y-2.5 text-xs text-slate-700 leading-relaxed">
          <p>
            <strong className="text-slate-900">Diagonal bound:</strong> Each square has side{' '}
            <span className="font-mono">d/2</span>, so its maximum internal distance is{' '}
            <span className="font-mono">d/√2 ≈ 0.707d &lt; d</span>.
          </p>
          <p>
            <strong className="text-slate-900">Same-side invariant:</strong> Two points inside the same box lie on the same side of{' '}
            <span className="font-mono">L</span>, which contradicts{' '}
            <span className="font-mono">d = min(d_L, d_R)</span>. Hence at most <strong>1 point per box</strong>.
          </p>
          <p>
            <strong className="text-slate-900">Index bound:</strong> Over the <span className="font-mono">2d × 2d</span> region (16 boxes), at most 15 other points can sit between <span className="font-mono">pᵢ</span> and <span className="font-mono">pⱼ</span>, so{' '}
            <span className="font-mono font-semibold text-blue-700">|j − i| ≤ 15</span>.
          </p>
        </div>
      </div>
    </div>
  );
}

export function PolynomialSampleLab() {
  const [xVal, setXVal] = useState(5);
  const p = (x: number) => 5 * x ** 3 + 4 * x ** 2 + 3 * x + 6;
  const q = (x: number) => 4 * x ** 3 - 2 * x + 1;
  const px = p(xVal);
  const qx = q(xVal);
  const rx = px * qx;

  const basePoints = [0, 1, 2, 3, 4, 5, 6];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            CO5 Q12 Sample Representation Verifier (Degree 6 → 7 Points)
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            P(x)=5x³+4x²+3x+6 · Interpolated Q(x)=4x³−2x+1 · R(x)=P(x)·Q(x)
          </p>
        </div>

        <label className="flex items-center gap-2 text-xs">
          <span className="text-slate-600">Test any x:</span>
          <input
            type="number"
            value={xVal}
            onChange={(e) => setXVal(Number(e.target.value) || 0)}
            className="w-16 px-2 py-1 rounded border border-slate-300 font-mono tabular-nums"
          />
        </label>
      </div>

      <div className="mt-3 rounded-lg border border-blue-200 bg-blue-50/70 px-3 py-2 font-mono text-xs text-blue-900 tabular-nums">
        At x = {xVal}:  P({xVal}) = {px}  ×  Q({xVal}) = {qx}  ⇒  R({xVal}) = {rx.toLocaleString()}
      </div>

      <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full text-xs text-left">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
            <tr>
              <th className="py-2 px-3 font-medium">x</th>
              <th className="py-2 px-3 font-medium text-right">P(x)</th>
              <th className="py-2 px-3 font-medium text-right">Q(x)</th>
              <th className="py-2 px-3 font-medium text-right">R(x) = P(x)·Q(x)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 tabular-nums font-mono">
            {basePoints.map((x) => (
              <tr key={x} className={x >= 1 && x <= 4 ? 'bg-white' : 'bg-slate-50/60'}>
                <td className="py-1.5 px-3 font-semibold text-slate-900">{x}</td>
                <td className="py-1.5 px-3 text-right text-slate-700">{p(x).toLocaleString()}</td>
                <td className="py-1.5 px-3 text-right text-slate-700">{q(x).toLocaleString()}</td>
                <td className="py-1.5 px-3 text-right font-semibold text-blue-700">
                  {(p(x) * q(x)).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
