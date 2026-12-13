import { Check, ChevronDown, ChevronUp, Info } from 'lucide-react';
import { PracticeQuestion } from '../types/solutions';
import SimulatorRenderer from './SimulatorRenderer';

interface QuestionViewProps {
  question: PracticeQuestion;
  isExpanded: boolean;
  isReviewed: boolean;
  onToggleExpand: () => void;
  onToggleReviewed: () => void;
}

export default function QuestionView({
  question,
  isExpanded,
  isReviewed,
  onToggleExpand,
  onToggleReviewed,
}: QuestionViewProps) {
  return (
    <article
      id={question.id}
      className="rounded-xl border border-slate-200 bg-white transition-colors"
    >
      {/* Question Header / Summary */}
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
            <span className="font-semibold text-blue-700">{question.setLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono font-medium text-slate-700">
              Q{String(question.slNo).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {question.ll} {question.llName}
            </span>
            <span aria-hidden="true">·</span>
            <span>{question.topic}</span>
            {question.complexity && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-slate-600">{question.complexity}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 no-print">
            <button
              type="button"
              onClick={onToggleReviewed}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                isReviewed
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              {isReviewed ? 'Reviewed' : 'Mark Reviewed'}
            </button>

            <button
              type="button"
              onClick={onToggleExpand}
              aria-expanded={isExpanded}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              {isExpanded ? (
                <>
                  Hide Solution
                  <ChevronUp className="w-3.5 h-3.5" />
                </>
              ) : (
                <>
                  View Solution
                  <ChevronDown className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </div>

        <h3 className="text-base sm:text-[17px] font-semibold text-slate-900 leading-snug">
          {question.question}
        </h3>

        {/* Final Answer Summary Box */}
        <div className="mt-4 rounded-lg border border-blue-200/80 bg-blue-50/50 px-4 py-3">
          <div className="text-[11px] font-semibold text-blue-800 mb-1">Final Answer</div>
          <p className="text-sm text-slate-900 leading-relaxed">{question.finalAnswer}</p>
        </div>

        {question.note && (
          <div className="mt-3 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/60 px-4 py-2.5 text-xs text-amber-900 leading-relaxed">
            <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>{question.note}</span>
          </div>
        )}
      </div>

      {/* Expanded Step-by-Step Solution */}
      {isExpanded && (
        <div className="border-t border-slate-100 bg-slate-50/40 px-5 py-5 sm:px-6 space-y-5">
          {question.steps.map((step, sIdx) => (
            <div key={sIdx} className="space-y-2.5">
              <h4 className="text-sm font-semibold text-slate-900">{step.title}</h4>
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line max-w-[75ch]">
                {step.body}
              </p>

              {step.math && (
                <pre className="rounded-lg border border-slate-200 bg-white px-4 py-3 font-mono text-xs sm:text-[13px] text-slate-900 overflow-x-auto leading-relaxed tabular-nums">
                  {step.math}
                </pre>
              )}

              {step.code && (
                <pre className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-3.5 font-mono text-xs text-slate-100 overflow-x-auto leading-relaxed">
                  {step.code}
                </pre>
              )}

              {step.table && (
                <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                      <tr>
                        {step.table.headers.map((h, hIdx) => (
                          <th key={hIdx} className="py-2.5 px-3 font-semibold whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 tabular-nums">
                      {step.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50/70">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-2 px-3 ${
                                cIdx === 0 ? 'font-mono font-medium text-slate-900' : 'text-slate-700'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}

          {question.simulator && (
            <div className="pt-2 no-print">
              <SimulatorRenderer kind={question.simulator} />
            </div>
          )}
        </div>
      )}
    </article>
  );
}
