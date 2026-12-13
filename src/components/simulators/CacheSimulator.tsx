import { useMemo, useState } from 'react';

interface CacheStep {
  step: number;
  page: string;
  hit: boolean;
  evicted: string | null;
  reason: string;
  cache: string[];
}

function simulateCache(seq: string[], capacity: number, policy: 'optimal' | 'lifo'): CacheStep[] {
  const cache: string[] = [];
  const steps: CacheStep[] = [];

  seq.forEach((page, idx) => {
    if (cache.includes(page)) {
      steps.push({
        step: idx + 1,
        page,
        hit: true,
        evicted: null,
        reason: 'Cache Hit',
        cache: [...cache],
      });
      return;
    }

    if (cache.length < capacity) {
      cache.push(page);
      steps.push({
        step: idx + 1,
        page,
        hit: false,
        evicted: null,
        reason: 'Compulsory miss (free slot)',
        cache: [...cache],
      });
      return;
    }

    let evictedPage = cache[cache.length - 1];
    let reason = '';

    if (policy === 'lifo') {
      evictedPage = cache.pop()!;
      cache.push(page);
      reason = `LIFO: evicted ${evictedPage} (last brought in)`;
    } else {
      let farthestIdx = -1;
      let victimIdx = 0;
      cache.forEach((item, cIdx) => {
        const nextPos = seq.indexOf(item, idx + 1);
        const dist = nextPos === -1 ? Infinity : nextPos;
        if (dist > farthestIdx) {
          farthestIdx = dist;
          victimIdx = cIdx;
        }
      });
      evictedPage = cache[victimIdx];
      cache[victimIdx] = page;
      reason =
        farthestIdx === Infinity
          ? `Optimal: ${evictedPage} never used again`
          : `Optimal: ${evictedPage} farthest next use (step ${farthestIdx + 1})`;
    }

    steps.push({
      step: idx + 1,
      page,
      hit: false,
      evicted: evictedPage,
      reason,
      cache: [...cache],
    });
  });

  return steps;
}

const PRESETS = {
  q12: {
    label: 'CO4 Q12 (Cap = 3)',
    capacity: 3,
    seq: ['C', 'B', 'A', 'D', 'A', 'B', 'A', 'B', 'C'],
    defaultPolicy: 'optimal' as const,
  },
  q20: {
    label: 'CO4 Q20 (Cap = 4)',
    capacity: 4,
    seq: ['3', '5', '2', '4', '8', '0', '6', '3', '9', '6', '0', '1', '2', '1', '3', '2', '2', '3', '5', '8', '1', '4'],
    defaultPolicy: 'lifo' as const,
  },
};

export default function CacheSimulator({ defaultPreset = 'q12' }: { defaultPreset?: 'q12' | 'q20' }) {
  const [preset, setPreset] = useState<'q12' | 'q20'>(defaultPreset);
  const [selectedStep, setSelectedStep] = useState<number>(0);

  const cfg = PRESETS[preset];
  const optSteps = useMemo(() => simulateCache(cfg.seq, cfg.capacity, 'optimal'), [cfg]);
  const lifoSteps = useMemo(() => simulateCache(cfg.seq, cfg.capacity, 'lifo'), [cfg]);

  const optMisses = optSteps.filter((s) => !s.hit).length;
  const lifoMisses = lifoSteps.filter((s) => !s.hit).length;
  const activeStep = Math.min(selectedStep, cfg.seq.length - 1);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            Cache Eviction Comparator — Farthest in Future vs. LIFO
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Click any access step below to inspect cache slots and eviction decisions
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
          {(['q12', 'q20'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setPreset(k);
                setSelectedStep(0);
              }}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                preset === k ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {PRESETS[k].label}
            </button>
          ))}
        </div>
      </div>

      {/* Sequence Strip */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {cfg.seq.map((page, i) => {
          const isSel = i === activeStep;
          const optHit = optSteps[i].hit;
          return (
            <button
              key={`${i}-${page}`}
              type="button"
              onClick={() => setSelectedStep(i)}
              className={`min-w-[34px] px-2 py-1.5 rounded-md border text-xs font-mono font-medium tabular-nums transition-colors ${
                isSel
                  ? 'bg-blue-700 border-blue-700 text-white'
                  : optHit
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                  : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
              }`}
            >
              <div>{page}</div>
              <div className={`text-[9px] ${isSel ? 'text-blue-100' : 'text-slate-400'}`}>#{i + 1}</div>
            </button>
          );
        })}
      </div>

      {/* Side by side comparison at selected step */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          {
            title: 'Optimal (Farthest in Future)',
            totalMisses: optMisses,
            steps: optSteps,
          },
          {
            title: 'LIFO (Last Brought In Evicted First)',
            totalMisses: lifoMisses,
            steps: lifoSteps,
          },
        ].map((panel) => {
          const st = panel.steps[activeStep];
          return (
            <div key={panel.title} className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-900">{panel.title}</span>
                <span className="text-xs font-mono font-medium text-slate-700 tabular-nums">
                  {panel.totalMisses} misses · {cfg.seq.length - panel.totalMisses} hits
                </span>
              </div>

              <div className="flex items-center gap-2">
                {Array.from({ length: cfg.capacity }).map((_, slot) => {
                  const val = st.cache[slot];
                  return (
                    <div
                      key={slot}
                      className={`h-10 flex-1 rounded-md border flex items-center justify-center font-mono text-sm font-semibold tabular-nums ${
                        val !== undefined
                          ? val === st.page && !st.hit
                            ? 'bg-blue-700 border-blue-700 text-white'
                            : 'bg-white border-slate-300 text-slate-900'
                          : 'bg-slate-100 border-dashed border-slate-300 text-slate-400'
                      }`}
                    >
                      {val ?? '—'}
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <span className={st.hit ? 'font-semibold text-emerald-700' : 'font-semibold text-amber-700'}>
                  {st.hit ? 'HIT' : 'MISS'} {st.evicted ? `(Evicted ${st.evicted})` : ''}
                </span>
                <span className="text-slate-600 text-right">{st.reason}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
