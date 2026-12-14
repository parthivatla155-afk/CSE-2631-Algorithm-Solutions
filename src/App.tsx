import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronsDownUp,
  ChevronsUpDown,
  Printer,
  RotateCcw,
  Search,
  BookOpen,
  PlayCircle,
  FileText,
} from 'lucide-react';
import { CO4_QUESTIONS, COURSE_OUTCOMES } from './data/co4Solutions';
import { CO5_QUESTIONS } from './data/co5Solutions';
import { CourseOutcome, LearningLevel, PracticeQuestion, SimulatorKind } from './types/solutions';
import QuestionView from './components/QuestionView';
import SimulatorRenderer from './components/SimulatorRenderer';
import StudyGuide from './components/StudyGuide';

const ALL_QUESTIONS: PracticeQuestion[] = [...CO4_QUESTIONS, ...CO5_QUESTIONS];
const STORAGE_KEY = 'cse2631_reviewed_questions_v2';

const LAB_ITEMS: { id: SimulatorKind; label: string; ref: string }[] = [
  { id: 'interval-q1', label: 'Interval Scheduling', ref: 'CO4 Q1, Q2, Q10, Q16' },
  { id: 'huffman-q4', label: 'Huffman Tree Builder', ref: 'CO4 Q4–Q6, Q9, Q15' },
  { id: 'mst-q7', label: 'MST (Kruskal & Prim)', ref: 'CO4 Q7, Q8, Q21' },
  { id: 'cache-q20', label: 'Cache Eviction (Optimal vs LIFO)', ref: 'CO4 Q12, Q20' },
  { id: 'cluster-q13', label: '5-Vertex Clustering', ref: 'CO4 Q13' },
  { id: 'lateness-q14', label: '10-Job Lateness', ref: 'CO4 Q14' },
  { id: 'karatsuba-q4', label: 'Karatsuba Binary', ref: 'CO5 Q4' },
  { id: 'inversions-q2', label: 'Significant Inversions', ref: 'CO5 Q2, Q8, Q16' },
  { id: 'closest-pair-q10', label: 'Closest Pair Strip Proof', ref: 'CO5 Q10' },
  { id: 'polynomial-q12', label: 'Polynomial Sampling', ref: 'CO5 Q12' },
];

export default function App() {
  const [currentTab, setCurrentTab] = useState<'questions' | 'labs' | 'guide'>('questions');
  const [coFilter, setCoFilter] = useState<'ALL' | CourseOutcome>('ALL');
  const [llFilter, setLlFilter] = useState<'ALL' | LearningLevel>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLab, setActiveLab] = useState<SimulatorKind>('interval-q1');

  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(ALL_QUESTIONS.map((q) => q.id))
  );

  const [reviewedIds, setReviewedIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return new Set(parsed);
      }
    } catch {
      // Ignore storage read errors
    }
    return new Set();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(reviewedIds)));
    } catch {
      // Ignore storage write errors
    }
  }, [reviewedIds]);

  const filteredQuestions = useMemo(() => {
    const qLower = searchQuery.trim().toLowerCase();
    return ALL_QUESTIONS.filter((item) => {
      if (coFilter !== 'ALL' && item.co !== coFilter) return false;
      if (llFilter !== 'ALL' && item.ll !== llFilter) return false;
      if (!qLower) return true;
      return (
        item.question.toLowerCase().includes(qLower) ||
        item.finalAnswer.toLowerCase().includes(qLower) ||
        item.topic.toLowerCase().includes(qLower) ||
        `q${item.slNo}`.includes(qLower)
      );
    });
  }, [coFilter, llFilter, searchQuery]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleReviewed = (id: string) => {
    setReviewedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAllFiltered = () => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      filteredQuestions.forEach((q) => next.add(q.id));
      return next;
    });
  };

  const collapseAllFiltered = () => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      filteredQuestions.forEach((q) => next.delete(q.id));
      return next;
    });
  };

  const jumpToQuestion = (q: PracticeQuestion) => {
    setCurrentTab('questions');
    setCoFilter('ALL');
    setLlFilter('ALL');
    setSearchQuery('');
    setExpandedIds((prev) => {
      const next = new Set(prev);
      next.add(q.id);
      return next;
    });
    setTimeout(() => {
      const el = document.getElementById(q.id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  const reviewedCount = reviewedIds.size;
  const totalCount = ALL_QUESTIONS.length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Three-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            CSE 2631 Solutions
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => setCurrentTab('questions')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                currentTab === 'questions' ? 'text-blue-700 font-semibold' : ''
              }`}
            >
              Practice Sets
            </button>
            <button
              type="button"
              onClick={() => setCurrentTab('labs')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                currentTab === 'labs' ? 'text-blue-700 font-semibold' : ''
              }`}
            >
              Interactive Labs
            </button>
            <button
              type="button"
              onClick={() => setCurrentTab('guide')}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                currentTab === 'guide' ? 'text-blue-700 font-semibold' : ''
              }`}
            >
              Study Guide
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Sheet
            </button>
          </div>
        </div>
      </header>

      {/* Hero / Course Header */}
      <section id="top" className="border-b border-slate-200 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-medium text-slate-700">ITER, Siksha ‘O’ Anusandhan</span>
                <span aria-hidden="true">·</span>
                <span>B.Tech 3rd Semester</span>
                <span aria-hidden="true">·</span>
                <span>Algorithm Analysis and Design 1 (CSE 2631)</span>
                <span aria-hidden="true">·</span>
                <span>2026–2027</span>
              </div>
              <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                Practice Sets 04 &amp; 05 — Complete Solutions &amp; Simulator Hub
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Explore step-by-step proofs, worked tables, complexity derivations, and interactive simulators for all 38 practice questions.
              </p>
            </div>

            {/* Study Progress Summary */}
            <div className="flex items-center gap-6 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 shrink-0 tabular-nums">
              <div>
                <div className="text-xs text-slate-500">CO4 Greedy</div>
                <div className="font-mono text-lg font-semibold text-slate-900">21 Qs</div>
              </div>
              <div className="h-8 w-px bg-slate-200" />
              <div>
                <div className="text-xs text-slate-500">CO5 D&amp;C</div>
                <div className="font-mono text-lg font-semibold text-slate-900">17 Qs</div>
              </div>
              <div className="h-8 w-px bg-slate-200" />
              <div>
                <div className="text-xs text-slate-500">Reviewed</div>
                <div className="font-mono text-lg font-semibold text-blue-700">
                  {reviewedCount} / {totalCount}
                </div>
              </div>
              {reviewedCount > 0 && (
                <button
                  type="button"
                  onClick={() => setReviewedIds(new Set())}
                  title="Reset reviewed progress"
                  className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors no-print"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Tab Bar */}
          <div className="flex flex-wrap items-center gap-2 mt-8 pt-6 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setCurrentTab('questions')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
                currentTab === 'questions'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              All 38 Solutions Explorer
            </button>
            <button
              type="button"
              onClick={() => setCurrentTab('labs')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
                currentTab === 'labs'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <PlayCircle className="w-3.5 h-3.5" />
              Interactive Algorithm Labs ({LAB_ITEMS.length})
            </button>
            <button
              type="button"
              onClick={() => setCurrentTab('guide')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
                currentTab === 'guide'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Conceptual Study Guide
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8">
        {currentTab === 'guide' && <StudyGuide />}

        {currentTab === 'labs' && (
          <div className="space-y-6">
            <div className="mb-4">
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Interactive Algorithm Workbench
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Test edge cases, edit inputs, and trace greedy and divide-and-conquer executions step by step.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-2">
              {LAB_ITEMS.map((lab) => (
                <button
                  key={lab.id}
                  type="button"
                  onClick={() => setActiveLab(lab.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left whitespace-nowrap shrink-0 ${
                    activeLab === lab.id
                      ? 'bg-blue-700 text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <span>{lab.label}</span>
                  <span
                    className={`ml-1.5 text-[11px] ${
                      activeLab === lab.id ? 'text-blue-100' : 'text-slate-400'
                    }`}
                  >
                    · {lab.ref}
                  </span>
                </button>
              ))}
            </div>

            <SimulatorRenderer kind={activeLab} />
          </div>
        )}

        {currentTab === 'questions' && (
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Left Sticky Question Navigator */}
            <aside className="w-full lg:w-72 shrink-0 lg:sticky lg:top-24 rounded-xl border border-slate-200 bg-white p-4 no-print">
              <div className="text-xs font-semibold text-slate-900 mb-3">Question Index</div>

              <div className="space-y-4 max-h-[calc(100vh-12rem)] overflow-y-auto pr-1">
                <div>
                  <div className="text-[11px] font-semibold text-slate-500 mb-2">
                    Practice Set 04 · CO4 Greedy (21)
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {CO4_QUESTIONS.map((q) => {
                      const done = reviewedIds.has(q.id);
                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => jumpToQuestion(q)}
                          title={`CO4 Q${q.slNo}: ${q.topic}`}
                          className={`h-8 rounded-md font-mono text-xs font-medium tabular-nums border transition-colors ${
                            done
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-800'
                          }`}
                        >
                          {q.slNo}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <div className="text-[11px] font-semibold text-slate-500 mb-2">
                    Practice Set 05 · CO5 Divide &amp; Conquer (17)
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {CO5_QUESTIONS.map((q) => {
                      const done = reviewedIds.has(q.id);
                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => jumpToQuestion(q)}
                          title={`CO5 Q${q.slNo}: ${q.topic}`}
                          className={`h-8 rounded-md font-mono text-xs font-medium tabular-nums border transition-colors ${
                            done
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-800'
                          }`}
                        >
                          {q.slNo}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-3 flex items-center gap-2 text-[11px] text-slate-500">
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Green cells indicate reviewed questions</span>
                </div>
              </div>
            </aside>

            {/* Right Workspace Content */}
            <div className="flex-1 min-w-0 space-y-6 w-full">
              {/* Filter & Search Toolbar */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3 no-print">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {/* Set Segmented Control */}
                  <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                    {(
                      [
                        ['ALL', 'All (38)'],
                        ['CO4', 'CO4 Greedy (21)'],
                        ['CO5', 'CO5 Divide & Conquer (17)'],
                      ] as const
                    ).map(([val, label]) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setCoFilter(val)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          coFilter === val
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {/* Search Input */}
                  <div className="relative flex-1 min-w-[220px] max-w-sm">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search topic, algorithm, or keyword..."
                      className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-600"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                  {/* Learning Level Filter */}
                  <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
                    {(['ALL', 'L-2', 'L-3', 'L-4', 'L-5', 'L-6'] as const).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setLlFilter(lvl)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                          llFilter === lvl
                            ? 'bg-blue-700 text-white shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {lvl === 'ALL' ? 'All Levels' : lvl}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500 tabular-nums mr-1">
                      Showing {filteredQuestions.length} of {totalCount}
                    </span>
                    <button
                      type="button"
                      onClick={expandAllFiltered}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                    >
                      <ChevronsUpDown className="w-3.5 h-3.5" />
                      Expand All
                    </button>
                    <button
                      type="button"
                      onClick={collapseAllFiltered}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                    >
                      <ChevronsDownUp className="w-3.5 h-3.5" />
                      Collapse All
                    </button>
                  </div>
                </div>
              </div>

              {/* Question List */}
              {filteredQuestions.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-10 text-center space-y-2">
                  <p className="text-sm font-medium text-slate-900">
                    No questions match your current filters.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCoFilter('ALL');
                      setLlFilter('ALL');
                      setSearchQuery('');
                    }}
                    className="px-4 py-2 text-xs font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {filteredQuestions.map((q) => (
                    <QuestionView
                      key={q.id}
                      question={q}
                      isExpanded={expandedIds.has(q.id)}
                      isReviewed={reviewedIds.has(q.id)}
                      onToggleExpand={() => toggleExpand(q.id)}
                      onToggleReviewed={() => toggleReviewed(q.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Course Outcomes Reference Table */}
        <section id="outcomes" className="mt-14 pt-10 border-t border-slate-200">
          <div className="mb-4">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Course Outcomes Reference (CSE 2631)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Learning outcomes CO1–CO6 and Bloom’s taxonomy levels referenced across Practice Sets 04 and 05.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                <tr>
                  <th className="py-3 px-4 w-28">Outcome</th>
                  <th className="py-3 px-4">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COURSE_OUTCOMES.map((co) => (
                  <tr
                    key={co.code}
                    className={
                      co.code === 'CO4' || co.code === 'CO5' ? 'bg-blue-50/40' : 'bg-white'
                    }
                  >
                    <td className="py-3 px-4 font-mono text-xs font-semibold text-slate-900">
                      {co.code}
                    </td>
                    <td className="py-3 px-4 text-slate-700">{co.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <footer className="mt-16 border-t border-slate-200 bg-white py-6">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>CSE 2631 Algorithm Analysis and Design 1 · Practice Sets 04 &amp; 05</span>
          <span>L2 Understanding · L3 Application · L4 Analysis · L5 Evaluation · L6 Creation</span>
        </div>
      </footer>
    </div>
  );
}
