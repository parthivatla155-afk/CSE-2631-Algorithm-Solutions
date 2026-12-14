import { useMemo, useState } from 'react';
import { Play, RotateCcw, StepForward, StepBack } from 'lucide-react';

interface IntervalItem {
  id: string;
  start: number;
  finish: number;
}

type Strategy = 'eft' | 'shortest' | 'fewest-conflicts';

const PRESETS: Record<'q1' | 'q10' | 'q16' | 'counter', { title: string; items: IntervalItem[] }> = {
  q1: {
    title: 'CO4 Q1 & Q2 (10 Intervals)',
    items: [
      { id: 'I1', start: 0, finish: 2 },
      { id: 'I2', start: 3, finish: 4 },
      { id: 'I3', start: 3, finish: 7 },
      { id: 'I4', start: 0, finish: 1 },
      { id: 'I5', start: 2, finish: 4 },
      { id: 'I6', start: 0, finish: 1 },
      { id: 'I7', start: 4, finish: 7 },
      { id: 'I8', start: 7, finish: 9 },
      { id: 'I9', start: 6, finish: 10 },
      { id: 'I10', start: 8, finish: 10 },
    ],
  },
  q10: {
    title: 'CO4 Q10 (8 Intervals)',
    items: [
      { id: 'I1', start: 3, finish: 5 },
      { id: 'I2', start: 5, finish: 9 },
      { id: 'I3', start: 6, finish: 10 },
      { id: 'I4', start: 0, finish: 6 },
      { id: 'I5', start: 3, finish: 8 },
      { id: 'I6', start: 1, finish: 4 },
      { id: 'I7', start: 8, finish: 11 },
      { id: 'I8', start: 4, finish: 7 },
    ],
  },
  q16: {
    title: 'CO4 Q16 (11 Intervals)',
    items: [
      { id: 'a', start: 12, finish: 15 },
      { id: 'b', start: 8, finish: 11 },
      { id: 'c', start: 4, finish: 7 },
      { id: 'd', start: 0, finish: 3 },
      { id: 'e', start: 2, finish: 5 },
      { id: 'f', start: 6, finish: 9 },
      { id: 'g', start: 10, finish: 13 },
      { id: 'h', start: 10, finish: 13 },
      { id: 'i', start: 2, finish: 5 },
      { id: 'j', start: 10, finish: 13 },
      { id: 'k', start: 2, finish: 5 },
    ],
  },
  counter: {
    title: 'Shortest-Duration Counterexample',
    items: [
      { id: 'A', start: 0, finish: 5 },
      { id: 'B', start: 4, finish: 6 },
      { id: 'C', start: 5, finish: 10 },
    ],
  },
};

function overlaps(a: IntervalItem, b: IntervalItem): boolean {
  return Math.max(a.start, b.start) < Math.min(a.finish, b.finish);
}

interface SimStep {
  consideredId: string;
  accepted: boolean;
  reason: string;
  selectedIds: string[];
  rejectedIds: string[];
}

function runGreedy(items: IntervalItem[], strategy: Strategy): SimStep[] {
  const steps: SimStep[] = [];
  const selected: IntervalItem[] = [];
  const rejected = new Set<string>();

  if (strategy === 'eft') {
    const sorted = [...items].sort((a, b) => a.finish - b.finish || a.start - b.start);
    for (const item of sorted) {
      const conflict = selected.find((s) => overlaps(s, item));
      if (!conflict) {
        selected.push(item);
        steps.push({
          consideredId: item.id,
          accepted: true,
          reason: `Earliest finish (${item.finish}); start ${item.start} ≥ last finish`,
          selectedIds: selected.map((s) => s.id),
          rejectedIds: Array.from(rejected),
        });
      } else {
        rejected.add(item.id);
        steps.push({
          consideredId: item.id,
          accepted: false,
          reason: `Overlaps selected ${conflict.id}(${conflict.start},${conflict.finish})`,
          selectedIds: selected.map((s) => s.id),
          rejectedIds: Array.from(rejected),
        });
      }
    }
  } else if (strategy === 'shortest') {
    const sorted = [...items].sort(
      (a, b) => a.finish - a.start - (b.finish - b.start) || a.finish - b.finish
    );
    for (const item of sorted) {
      const conflict = selected.find((s) => overlaps(s, item));
      const dur = item.finish - item.start;
      if (!conflict) {
        selected.push(item);
        steps.push({
          consideredId: item.id,
          accepted: true,
          reason: `Duration ${dur}; compatible with current schedule`,
          selectedIds: selected.map((s) => s.id),
          rejectedIds: Array.from(rejected),
        });
      } else {
        rejected.add(item.id);
        steps.push({
          consideredId: item.id,
          accepted: false,
          reason: `Duration ${dur}, but overlaps ${conflict.id}(${conflict.start},${conflict.finish})`,
          selectedIds: selected.map((s) => s.id),
          rejectedIds: Array.from(rejected),
        });
      }
    }
  } else {
    let remaining = [...items];
    while (remaining.length > 0) {
      const counts = new Map<string, number>();
      for (const a of remaining) {
        let c = 0;
        for (const b of remaining) {
          if (a.id !== b.id && overlaps(a, b)) c++;
        }
        counts.set(a.id, c);
      }
      remaining.sort((a, b) => (counts.get(a.id) ?? 0) - (counts.get(b.id) ?? 0) || a.finish - b.finish);
      const chosen = remaining[0];
      const conflictCount = counts.get(chosen.id) ?? 0;
      selected.push(chosen);
      const nextRemaining: IntervalItem[] = [];
      for (const other of remaining.slice(1)) {
        if (overlaps(chosen, other)) {
          rejected.add(other.id);
        } else {
          nextRemaining.push(other);
        }
      }
      steps.push({
        consideredId: chosen.id,
        accepted: true,
        reason: `Fewest remaining conflicts (${conflictCount}); eliminated overlapping neighbors`,
        selectedIds: selected.map((s) => s.id),
        rejectedIds: Array.from(rejected),
      });
      remaining = nextRemaining;
    }
  }
  return steps;
}

export default function IntervalSimulator({
  defaultPreset = 'q1',
  defaultStrategy = 'eft',
}: {
  defaultPreset?: 'q1' | 'q10' | 'q16' | 'counter';
  defaultStrategy?: Strategy;
}) {
  const [preset, setPreset] = useState<'q1' | 'q10' | 'q16' | 'counter'>(defaultPreset);
  const [strategy, setStrategy] = useState<Strategy>(defaultStrategy);
  const [stepIdx, setStepIdx] = useState<number>(-1);

  const items = PRESETS[preset].items;
  const maxT = useMemo(() => Math.max(...items.map((i) => i.finish)), [items]);
  const steps = useMemo(() => runGreedy(items, strategy), [items, strategy]);
  const activeStep = stepIdx >= 0 ? steps[Math.min(stepIdx, steps.length - 1)] : null;
  const selectedSet = new Set(activeStep ? activeStep.selectedIds : []);
  const rejectedSet = new Set(activeStep ? activeStep.rejectedIds : []);

  const handlePresetChange = (next: 'q1' | 'q10' | 'q16' | 'counter') => {
    setPreset(next);
    setStepIdx(runGreedy(PRESETS[next].items, strategy).length - 1);
  };

  const handleStrategyChange = (next: Strategy) => {
    setStrategy(next);
    setStepIdx(runGreedy(items, next).length - 1);
  };

  const displayIdx = stepIdx === -1 ? steps.length - 1 : stepIdx;
  const displayStep = steps[displayIdx];
  const finalSelected = new Set(displayStep?.selectedIds ?? []);
  const finalRejected = new Set(displayStep?.rejectedIds ?? []);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">Interval Scheduling Timeline Explorer</h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Compare greedy rules step by step on a proportional time axis
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(['q1', 'q10', 'q16', 'counter'] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => handlePresetChange(key)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  preset === key
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {key === 'counter' ? 'Counterexample' : key.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(
              [
                ['eft', 'Earliest Finish'],
                ['shortest', 'Smallest Duration'],
                ['fewest-conflicts', 'Fewest Conflicts'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => handleStrategyChange(key)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  strategy === key
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums px-1">
          <span>t = 0</span>
          <span>Selected: {finalSelected.size} / {items.length} intervals</span>
          <span>t = {maxT}</span>
        </div>

        <div className="relative rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-1.5">
          {items.map((item) => {
            const leftPct = (item.start / maxT) * 100;
            const widthPct = ((item.finish - item.start) / maxT) * 100;
            const isSel = (stepIdx === -1 ? finalSelected : selectedSet).has(item.id);
            const isRej = (stepIdx === -1 ? finalRejected : rejectedSet).has(item.id);
            const isActive = displayStep?.consideredId === item.id;

            return (
              <div key={item.id} className="flex items-center gap-3 text-xs">
                <span className="w-10 shrink-0 font-mono font-medium text-slate-700 tabular-nums">
                  {item.id}
                </span>
                <div className="relative flex-1 h-6 bg-white rounded border border-slate-200/80">
                  <div
                    style={{ left: `${leftPct}%`, width: `${Math.max(widthPct, 4)}%` }}
                    className={`absolute top-0.5 bottom-0.5 rounded flex items-center justify-center font-mono text-[11px] font-medium tabular-nums transition-colors ${
                      isSel
                        ? 'bg-emerald-600 text-white'
                        : isRej
                        ? 'bg-slate-200 text-slate-500 line-through'
                        : 'bg-blue-100 text-blue-800'
                    } ${isActive ? 'ring-2 ring-blue-600 ring-offset-1' : ''}`}
                  >
                    ({item.start},{item.finish})
                  </div>
                </div>
                <span className="w-20 shrink-0 text-right font-medium tabular-nums">
                  {isSel ? (
                    <span className="text-emerald-700">Selected</span>
                  ) : isRej ? (
                    <span className="text-slate-400">Skipped</span>
                  ) : (
                    <span className="text-slate-500">Pending</span>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Controls */}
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
            onClick={() => setStepIdx((prev) => Math.max(0, (prev === -1 ? steps.length - 1 : prev) - 1))}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            <StepBack className="w-3.5 h-3.5" />
            Prev
          </button>
          <button
            type="button"
            onClick={() =>
              setStepIdx((prev) =>
                prev === -1 ? 0 : Math.min(steps.length - 1, prev + 1)
              )
            }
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

        {displayStep && (
          <p className="text-xs text-slate-600 tabular-nums">
            <span className="font-semibold text-slate-900">
              Step {displayIdx + 1}/{steps.length} ({displayStep.consideredId}):
            </span>{' '}
            {displayStep.reason}
          </p>
        )}
      </div>
    </div>
  );
}
