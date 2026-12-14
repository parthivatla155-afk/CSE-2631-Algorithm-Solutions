import { BookOpen, GitBranch, Layers, Zap, HelpCircle } from 'lucide-react';

export default function StudyGuide() {
  return (
    <div className="space-y-6">
      {/* Intro Banner */}
      <div className="rounded-xl border border-blue-200 bg-gradient-to-br from-blue-50/80 via-white to-slate-50 p-6 sm:p-8">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold">
            <BookOpen className="w-3.5 h-3.5" />
            CSE 2631 Conceptual Study Guide
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            Mastering Greedy Algorithms (CO4) &amp; Divide and Conquer (CO5)
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            This guide breaks down the core theoretical principles, invariant proof techniques, and master recurrence patterns required for B.Tech Algorithm Analysis and Design examinations.
          </p>
        </div>
      </div>

      {/* Two Pillar Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pillar 1: CO4 Greedy */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
              CO4: Greedy Paradigm
              </h3>
              <p className="text-xs text-slate-500">Make locally optimal choices at each step</p>
            </div>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <div className="rounded-lg bg-slate-50 p-3.5 border border-slate-100 space-y-1">
              <strong className="text-slate-900 block font-semibold">1. The Greedy-Choice Property</strong>
              <p>A globally optimal solution can be arrived at by making a locally optimal (greedy) choice without considering future subproblems.</p>
            </div>

            <div className="rounded-lg bg-slate-50 p-3.5 border border-slate-100 space-y-1">
              <strong className="text-slate-900 block font-semibold">2. Optimal Substructure</strong>
              <p>An optimal solution to the problem contains optimal solutions to subproblems. If you make a greedy choice, the remaining subproblem is of the exact same form.</p>
            </div>

            <div className="rounded-lg bg-slate-50 p-3.5 border border-slate-100 space-y-1">
              <strong className="text-slate-900 block font-semibold">3. Standard Proof Technique: Exchange Argument</strong>
              <p>Take any optimal solution O that differs from your greedy solution G. Show that by swapping an element of O with G without increasing cost (or decreasing weight), you transform O closer to G step by step.</p>
            </div>
          </div>
        </div>

        {/* Pillar 2: CO5 Divide & Conquer */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
              <GitBranch className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900">
                CO5: Divide and Conquer
              </h3>
              <p className="text-xs text-slate-500">Break down, solve recursively, and combine</p>
            </div>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <div className="rounded-lg bg-slate-50 p-3.5 border border-slate-100 space-y-1">
              <strong className="text-slate-900 block font-semibold">1. The Three Steps</strong>
              <p>• <strong>Divide:</strong> Split problem into smaller subproblems of the same type.<br />• <strong>Conquer:</strong> Solve subproblems recursively (base case when small).<br />• <strong>Combine:</strong> Merge subproblem solutions into the overall solution.</p>
            </div>

            <div className="rounded-lg bg-slate-50 p-3.5 border border-slate-100 space-y-1">
              <strong className="text-slate-900 block font-semibold">2. The Master Theorem for Recurrences</strong>
              <p className="font-mono text-xs text-blue-800 bg-white p-2 rounded border border-slate-200">
                T(n) = a·T(n/b) + f(n)
              </p>
              <p className="pt-1">Compare f(n) with n<sup>log_b a</sup>: Case 1 (subproblem heavy) ⇒ Θ(n<sup>log_b a</sup>); Case 2 (balanced) ⇒ Θ(n<sup>log_b a</sup> log n); Case 3 (work heavy) ⇒ Θ(f(n)).</p>
            </div>

            <div className="rounded-lg bg-slate-50 p-3.5 border border-slate-100 space-y-1">
              <strong className="text-slate-900 block font-semibold">3. Classic Applications</strong>
              <p>Merge Sort, Quick Sort (median pivot), Karatsuba Integer Multiplication, Counting Inversions, and Closest Pair of Points.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick FAQ / Glossary */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex items-center gap-2 text-slate-900 font-display font-bold">
          <HelpCircle className="w-5 h-5 text-blue-700" />
          Frequently Asked Exam Concepts
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2">
            <strong className="font-semibold text-slate-900 block">Why does Greedy fail for 0/1 Knapsack?</strong>
            <p className="text-slate-600 leading-relaxed">
              Because of empty capacity gaps. Sorting by value/weight ratio can leave unused space, whereas Dynamic Programming explores exact weight combinations.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2">
            <strong className="font-semibold text-slate-900 block">Why use Karatsuba over O(n²) multiplication?</strong>
            <p className="text-slate-600 leading-relaxed">
              Karatsuba uses Gauss’s trick to reduce 4 recursive half-size products to 3, achieving <span className="font-mono text-blue-700 font-semibold">Θ(n<sup>1.585</sup>)</span> time.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-2">
            <strong className="font-semibold text-slate-900 block">How does Merge Sort count inversions?</strong>
            <p className="text-slate-600 leading-relaxed">
              When merging two sorted halves, whenever an element in the right half is smaller than an element in the left half, it forms inversions with all remaining left elements simultaneously.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
