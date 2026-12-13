import { PracticeQuestion } from '../types/solutions';

export const CO5_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'co5-q1',
    co: 'CO5',
    setLabel: 'Practice Set 05',
    slNo: 1,
    ll: 'L-4',
    llName: 'Analysis',
    topic: 'Quicksort with Median Pivot',
    question:
      'Suppose Quicksort always pivots on the median of the current subarray. How many comparisons would Quicksort make in the worst case?',
    finalAnswer: 'Partitioning alone makes Θ(n log n) comparisons — specifically C(n) = C(⌊(n−1)/2⌋) + C(⌈(n−1)/2⌉) + (n − 1) ≈ n log₂ n − O(n). Even including deterministic O(n) median finding (BFPRT), total comparisons remain Θ(n log n).',
    complexity: 'Θ(n log n) worst-case comparisons',
    steps: [
      {
        title: '1. Exact Partition Comparison Recurrence',
        body: 'In a subarray of size n, placing the median at its sorted position requires comparing the remaining n − 1 elements against the pivot. The pivot divides the array into two subarrays of sizes ⌊(n − 1)/2⌋ and ⌈(n − 1)/2⌉:',
        math: 'C(n) = C(⌊(n−1)/2⌋) + C(⌈(n−1)/2⌉) + (n − 1),   with  C(0) = C(1) = 0',
      },
      {
        title: '2. Solving for n = 2ᵏ − 1',
        body: 'When n = 2ᵏ − 1, both halves have exact size 2ᵏ⁻¹ − 1:',
        math: 'C(2ᵏ − 1) = 2·C(2ᵏ⁻¹ − 1) + (2ᵏ − 2) = (k − 2)·2ᵏ + 2 ≈ n log₂ n − 2n',
      },
      {
        title: '3. Including Median-Finding Cost (If Not Oracle-Given)',
        body: 'If the median is computed at each step using deterministic linear-time selection (Median-of-Medians / BFPRT, ≤ 5.43n comparisons), the recurrence becomes C_total(n) = 2C_total(n/2) + c·n = Θ(n log n). Thus Quicksort completely avoids its Θ(n²) worst case.',
      },
    ],
  },
  {
    id: 'co5-q2',
    co: 'CO5',
    setLabel: 'Practice Set 05',
    slNo: 2,
    ll: 'L-3',
    llName: 'Application',
    topic: 'Significant Inversions',
    question:
      'Find the number of significant inversions in array A={36,23,44,7,11,20,34,10} where a significant inversion is i<j with A[i]>3A[j].',
    finalAnswer: 'Total significant inversions = 8: (36,7), (36,11), (36,10), (23,7), (44,7), (44,11), (44,10), (34,10).',
    complexity: 'O(n log n) via modified Merge Sort',
    simulator: 'inversions-q2',
    steps: [
      {
        title: '1. Divide and Conquer Strategy (Modified Merge Sort)',
        body: 'Split A = [36, 23, 44, 7, 11, 20, 34, 10] into Left = [36, 23, 44, 7] and Right = [11, 20, 34, 10]. Recursively count significant inversions inside Left, inside Right, and across (Left, Right) using two pointers on sorted halves before standard merging.',
      },
      {
        title: '2. Complete Breakdown by Element',
        body: 'Verify every pair (i < j) satisfying A[i] > 3·A[j]:',
        table: {
          headers: ['Index i', 'A[i]', 'Qualifying A[j] (j > i, 3·A[j] < A[i])', 'Count'],
          rows: [
            ['0', '36', '7 (3×7=21), 11 (3×11=33), 10 (3×10=30)', '3'],
            ['1', '23', '7 (3×7=21)', '1'],
            ['2', '44', '7 (21), 11 (33), 10 (30)', '3'],
            ['3', '7', 'None', '0'],
            ['4', '11', 'None', '0'],
            ['5', '20', 'None', '0'],
            ['6', '34', '10 (3×10=30)', '1'],
            ['7', '10', 'None', '0'],
            ['Total', '—', '8 significant inversions (Left: 3, Right: 1, Cross: 4)', '8'],
          ],
        },
      },
    ],
  },
  {
    id: 'co5-q3',
    co: 'CO5',
    setLabel: 'Practice Set 05',
    slNo: 3,
    ll: 'L-4',
    llName: 'Analysis',
    topic: 'Divide and Conquer Complexity',
    question: '"Divide and Conquer method solves any problem always in O(nlogn)." True or False? Justify.',
    finalAnswer: 'FALSE. Divide-and-Conquer algorithms span O(log n), O(n), O(n log n), O(n^1.585), O(n^2.807), and even O(n²) depending on branching factor a, subproblem shrink factor b, and combine cost f(n).',
    steps: [
      {
        title: '1. Master Theorem Counterexamples',
        body: 'In T(n) = a·T(n/b) + f(n), O(n log n) only occurs under specific balance conditions (e.g., a = b and f(n) = Θ(n)). Many Divide-and-Conquer algorithms are strictly faster or strictly slower:',
        table: {
          headers: ['Algorithm', 'Recurrence Relation', 'Time Complexity', 'Comparison vs. O(n log n)'],
          rows: [
            ['Binary Search', 'T(n) = T(n/2) + O(1)', 'O(log n)', 'Strictly faster'],
            ['D&C Array Sum / Min-Max', 'T(n) = 2T(n/2) + O(1)', 'O(n)', 'Strictly faster'],
            ['Merge Sort / Closest Pair', 'T(n) = 2T(n/2) + O(n)', 'O(n log n)', 'Exact match'],
            ['Karatsuba Multiplication', 'T(n) = 3T(n/2) + O(n)', 'O(n^{log₂ 3}) ≈ O(n^{1.585})', 'Strictly slower'],
            ['Strassen Matrix Mult.', 'T(n) = 7T(n/2) + O(n²)', 'O(n^{log₂ 7}) ≈ O(n^{2.807})', 'Strictly slower'],
            ['Unbalanced D&C (e.g. worst QuickSort)', 'T(n) = T(n−1) + O(n)', 'O(n²)', 'Strictly slower'],
          ],
        },
      },
    ],
  },
  {
    id: 'co5-q4',
    co: 'CO5',
    setLabel: 'Practice Set 05',
    slNo: 4,
    ll: 'L-3',
    llName: 'Application',
    topic: 'Karatsuba Binary Multiplication',
    question:
      'Find the product of binary numbers a=1011 and b=1100 using Karatsuba algorithm showing each division and combination step.',
    finalAnswer: '1011₂ × 1100₂ = 10000100₂ (in decimal: 11 × 12 = 132).',
    complexity: 'O(n^{1.585})',
    simulator: 'karatsuba-q4',
    steps: [
      {
        title: '1. Division Step (Split n = 4 bits at m = n/2 = 2)',
        body: 'Express a = a₁·2² + a₀ and b = b₁·2² + b₀:',
        math: 'a = 1011₂ (11₁₀)  ⇒  a₁ = 10₂ (2),   a₀ = 11₂ (3)\nb = 1100₂ (12₁₀)  ⇒  b₁ = 11₂ (3),   b₀ = 00₂ (0)',
      },
      {
        title: '2. Three Recursive Multiplications',
        body: 'Compute P₁ = a₁·b₁, P₂ = a₀·b₀, and P₃ = (a₁ + a₀)(b₁ + b₀):',
        math: 'P₁ = a₁ · b₁ = 10₂ × 11₂ = 110₂  (6₁₀)\nP₂ = a₀ · b₀ = 11₂ × 00₂ = 000₂  (0₁₀)\n(a₁ + a₀) = 10₂ + 11₂ = 101₂ (5₁₀),   (b₁ + b₀) = 11₂ + 00₂ = 11₂ (3₁₀)\nP₃ = 101₂ × 11₂ = 1111₂  (15₁₀)',
      },
      {
        title: '3. Combination Step (Middle Term & Bit Shifts)',
        body: 'Compute middle coefficient M = P₃ − P₁ − P₂ and combine with shifts 2⁴ and 2²:',
        math: 'M = P₃ − P₁ − P₂ = 1111₂ − 110₂ − 0₂ = 1001₂  (15 − 6 − 0 = 9₁₀)\n\nProduct = P₁ · 2⁴ + M · 2² + P₂\n        = 1100000₂  +  100100₂  +  0₂\n        = 10000100₂   (96 + 36 + 0 = 132₁₀)',
      },
    ],
  },
  {
    id: 'co5-q5',
    co: 'CO5',
    setLabel: 'Practice Set 05',
    slNo: 5,
    ll: 'L-3',
    llName: 'Application',
    topic: 'Karatsuba Recurrence & Complexity',
    question: 'Formulate the recurrence relation for Karatsuba algorithm and compute its time complexity.',
    finalAnswer: 'T(n) = 3T(n/2) + Θ(n), which solves by Master Theorem Case 1 to T(n) = Θ(n^{log₂ 3}) ≈ Θ(n^{1.585}).',
    complexity: 'Θ(n^{log₂ 3}) ≈ Θ(n^{1.585})',
    steps: [
      {
        title: '1. Formulate the Recurrence Relation',
        body: 'For two n-bit integers:\n• Splitting into n/2-bit halves: O(n)\n• Three recursive multiplications of ~n/2-bit numbers (P₁, P₂, P₃): 3·T(n/2)\n• Two additions (a₁+a₀, b₁+b₀), two subtractions (P₃ − P₁ − P₂), and bit shifts (≪ n, ≪ n/2): Θ(n)',
        math: 'T(n) = 3·T(n/2) + c·n,     T(1) = O(1)',
      },
      {
        title: '2. Solve Using the Master Theorem',
        body: 'Compare f(n) = c·n against the watershed function n^{log_b a} where a = 3, b = 2:',
        math: 'n^{log₂ 3} ≈ n^{1.58496}\nSince f(n) = O(n¹) = O(n^{log₂ 3 − ε}) for ε ≈ 0.58 > 0 (Case 1):\nT(n) = Θ(n^{log₂ 3}) ≈ Θ(n^{1.585})',
      },
    ],
  },
  {
    id: 'co5-q6',
    co: 'CO5',
    setLabel: 'Practice Set 05',
    slNo: 6,
    ll: 'L-2',
    llName: 'Understanding',
    topic: 'Algorithm Paradigms Matching',
    question:
      'Match set A = {Data Compression, Interval Scheduling, Weighted Interval Scheduling, Counting Inversion} with set B = {Dynamic Programming, Huffman code, Divide and Conquer, Greedy Method}.',
    finalAnswer: 'Data Compression ↔ Huffman code · Interval Scheduling ↔ Greedy Method · Weighted Interval Scheduling ↔ Dynamic Programming · Counting Inversion ↔ Divide and Conquer.',
    steps: [
      {
        title: '1. Complete Paradigm Mapping',
        body: 'Each problem in Set A maps uniquely to its canonical optimal algorithmic technique in Set B:',
        table: {
          headers: ['Set A (Problem)', 'Set B (Technique / Algorithm)', 'Rationale'],
          rows: [
            ['Data Compression', 'Huffman code', 'Optimal variable-length prefix coding via greedy frequency merging'],
            ['Interval Scheduling', 'Greedy Method', 'Earliest Finish Time First solves unweighted scheduling in O(n log n)'],
            ['Weighted Interval Scheduling', 'Dynamic Programming', 'Greedy fails with weights; DP uses OPT(j) = max(vⱼ + OPT(p(j)), OPT(j−1))'],
            ['Counting Inversion', 'Divide and Conquer', 'Modified Merge Sort counts cross-inversions in O(n log n)'],
          ],
        },
      },
    ],
  },
  {
    id: 'co5-q7',
    co: 'CO5',
    setLabel: 'Practice Set 05',
    slNo: 7,
    ll: 'L-3',
    llName: 'Application',
    topic: 'Quicksort Worst-Case Analysis',
    question:
      'If Quicksort selects the median as pivot every time PARTITION is called, what is the worst-case time complexity? Explain.',
    finalAnswer: 'Worst-case time complexity is Θ(n log n), because the median guarantees a balanced 50–50 split at every level and median selection + partitioning takes Θ(n) per level.',
    complexity: 'Θ(n log n)',
    steps: [
      {
        title: '1. Why Standard Quicksort Degrades to Θ(n²)',
        body: 'Standard Quicksort can pick the minimum or maximum element as pivot (e.g., sorted input with last-element pivot), creating an unbalanced 0 vs. (n − 1) split: T(n) = T(n−1) + Θ(n) = Θ(n²).',
      },
      {
        title: '2. Balanced Recurrence with Median Pivot',
        body: 'Using the deterministic Median-of-Medians algorithm (SELECT), the exact median of n elements can be found in Θ(n) worst-case time. PARTITION then takes Θ(n) time and splits the array into two subarrays of size at most ⌊n/2⌋:',
        math: 'T(n) ≤ 2·T(n/2) + Θ(n)\nBy Master Theorem Case 2 (a = 2, b = 2, f(n) = Θ(n^{log₂ 2})):\nT(n) = Θ(n log n)',
      },
    ],
  },
  {
    id: 'co5-q8',
    co: 'CO5',
    setLabel: 'Practice Set 05',
    slNo: 8,
    ll: 'L-4',
    llName: 'Analysis',
    topic: 'Significant Inversions',
    question:
      'Find the number of significant inversions in A=⟨55,38,32,21,10⟩, where significant inversion is i<j such that A[i]>2A[j].',
    finalAnswer: 'Total significant inversions = 5: (55,21), (55,10), (38,10), (32,10), (21,10).',
    complexity: 'O(n log n)',
    simulator: 'inversions-q8',
    steps: [
      {
        title: '1. Divide and Conquer Execution on ⟨55, 38, 32, 21, 10⟩',
        body: 'Split into Left = ⟨55, 38⟩ (0 internal significant inversions, since 55 ≤ 2×38=76) and Right = ⟨32, 21, 10⟩ (2 internal significant inversions: (32,10) and (21,10)).\nCross-inversions between sorted Left [38, 55] and sorted Right [10, 21, 32]:\n• For 38: 38 > 2×10 (1 count)\n• For 55: 55 > 2×10 and 55 > 2×21 (2 counts)\nTotal = 0 + 2 + 3 = 5.',
        table: {
          headers: ['Index i', 'A[i]', 'Threshold < A[i]/2', 'Qualifying A[j] (j > i)', 'Count'],
          rows: [
            ['0', '55', '< 27.5', '21, 10', '2'],
            ['1', '38', '< 19.0', '10', '1'],
            ['2', '32', '< 16.0', '10', '1'],
            ['3', '21', '< 10.5', '10', '1'],
            ['4', '10', '< 5.0', 'None', '0'],
            ['Total', '—', '—', '5 significant inversions', '5'],
          ],
        },
      },
    ],
  },
  {
    id: 'co5-q9',
    co: 'CO5',
    setLabel: 'Practice Set 05',
    slNo: 9,
    ll: 'L-5',
    llName: 'Evaluation',
    topic: 'Karatsuba Asymptotic Superiority',
    question:
      'Derive the recurrence formula for Karatsuba integer multiplication and show its running time is less than O(n2).',
    finalAnswer: 'Using Gauss’s trick reduces 4 recursive half-size multiplications to 3: T(n) = 3T(n/2) + cn = Θ(n^{log₂ 3}) ≈ Θ(n^{1.585}), and since lim_{n→∞} n^{1.585} / n² = 0, Karatsuba is strictly o(n²).',
    complexity: 'o(n²), specifically Θ(n^{1.585})',
    steps: [
      {
        title: '1. Algebraic Derivation of the 3-Subproblem Trick',
        body: 'Write two n-bit integers as X = X₁·2^{n/2} + X₀ and Y = Y₁·2^{n/2} + Y₀. Standard divide-and-conquer computes 4 half-size products (X₁Y₁, X₁Y₀, X₀Y₁, X₀Y₀), giving T(n) = 4T(n/2) + cn = Θ(n²). Karatsuba eliminates one multiplication via:',
        math: 'X₁Y₀ + X₀Y₁ = (X₁ + X₀)(Y₁ + Y₀) − X₁Y₁ − X₀Y₀\n⇒  Only 3 recursive products needed: T(n) = 3·T(n/2) + c·n',
      },
      {
        title: '2. Explicit Recursion Tree Proof',
        body: 'Unrolling the recursion tree of depth k = log₂ n:\n• At level i (0 ≤ i < k), there are 3ⁱ subproblems, each of size n/2ⁱ, taking c·(n/2ⁱ) combine work.\n• Total work across all levels:',
        math: 'T(n) = Σ_{i=0}^{log₂ n − 1} c·n·(3/2)ⁱ + Θ(3^{log₂ n})\n     = c·n · [ (3/2)^{log₂ n} − 1 ] / (3/2 − 1) + Θ(n^{log₂ 3})\n     = 2c·(n^{log₂ 3} − n) + Θ(n^{log₂ 3}) = Θ(n^{log₂ 3}) ≈ Θ(n^{1.585})',
      },
      {
        title: '3. Showing T(n) is Strictly Less Than O(n²)',
        body: 'Take the asymptotic limit ratio against n²:',
        math: 'lim_{n → ∞}  n^{log₂ 3} / n² = lim_{n → ∞}  n^{1.585 − 2} = lim_{n → ∞}  n^{−0.415} = 0\n⇒  T(n) ∈ o(n²)  (strictly asymptotically faster than quadratic multiplication).',
      },
    ],
  },
  {
    id: 'co5-q10',
    co: 'CO5',
    setLabel: 'Practice Set 05',
    slNo: 10,
    ll: 'L-3',
    llName: 'Application',
    topic: 'Closest Pair of Points',
    question:
      'For closest pair of points, if vertical line L splits points such that pi∈left and pj∈right with dist(pi,pj)<d, prove that j−i≤15.',
    finalAnswer: 'Partitioning the 2d × 2d neighborhood around pᵢ in the vertical strip into sixteen (d/2) × (d/2) squares guarantees each square holds at most 1 point (diagonal d/√2 < d), bounding the y-sorted strip gap to |j − i| ≤ 15.',
    simulator: 'closest-pair-q10',
    steps: [
      {
        title: '1. Setup of the Strip S',
        body: 'Let d = min(d_L, d_R) be the minimum distance found recursively in the Left and Right halves separated by vertical line L (x = x_L). Collect all points within horizontal distance < d of L into strip S, sorted in non-decreasing order of y-coordinate: p₁, p₂, …, p_m.',
      },
      {
        title: '2. The 4 × 4 Grid of (d/2) × (d/2) Squares',
        body: 'Suppose pᵢ ∈ Left and pⱼ ∈ Right satisfy dist(pᵢ, pⱼ) < d. Then both pᵢ and pⱼ lie inside the strip [x_L − d, x_L + d], and their vertical separation is |y(pⱼ) − y(pᵢ)| ≤ dist(pᵢ, pⱼ) < d.\n\nDivide the 2d × 2d region [x_L − d, x_L + d] × [y(pᵢ) − d, y(pᵢ) + d] (or the 2d × 2d box containing both points) into 16 squares of side length d/2 × d/2 (2 columns on Left of L, 2 columns on Right of L, 4 rows tall).',
        math: 'Diagonal of one (d/2) × (d/2) square = √((d/2)² + (d/2)²) = d / √2 ≈ 0.707d < d',
      },
      {
        title: '3. Pigeonhole Bound (|j − i| ≤ 15)',
        body: 'Each (d/2) × (d/2) square lies entirely on one side of L (either Left or Right). Because every pair of points on the same side of L has distance ≥ d, and two points inside the same (d/2) × (d/2) square would have distance ≤ d/√2 < d, EVERY square can contain at most 1 point from S!\n\nWith 16 squares total in the 4 × 4 box (one containing pᵢ, leaving at most 15 other squares for points between pᵢ and pⱼ in y-sorted order), there can be at most 15 points between i and j:',
        math: '⇒  |j − i| ≤ 15   (and restricting to y ≥ y(pᵢ) tightens this to j − i ≤ 7).',
      },
    ],
  },
  {
    id: 'co5-q11',
    co: 'CO5',
    setLabel: 'Practice Set 05',
    slNo: 11,
    ll: 'L-4',
    llName: 'Analysis',
    topic: 'Closest Pair Complexity',
    question: 'State the time and space complexity of closest pair of points algorithm using Divide and Conquer.',
    finalAnswer: 'Time Complexity: O(n log n) when points are presorted by x and y; Space Complexity: O(n).',
    complexity: 'Time: O(n log n) · Space: O(n)',
    steps: [
      {
        title: '1. Time Complexity Analysis — O(n log n)',
        body: '• Presort points once by x-coordinate (P_x) and y-coordinate (P_y): O(n log n).\n• Divide into L and R of size n/2 (splitting P_y in O(n) linear time without re-sorting!).\n• Conquer recursively: 2·T(n/2).\n• Combine: build y-sorted strip S in O(n) and compare each point against at most 15 (or 7) successors in O(n).\n• Recurrence: T(n) = 2·T(n/2) + O(n) = O(n log n) (Master Theorem Case 2). Note: failing to presort P_y degrades time to O(n log² n).',
      },
      {
        title: '2. Space Complexity Analysis — O(n)',
        body: '• Presorted arrays P_x, P_y and auxiliary strip S require Θ(n) space.\n• Recursion call stack depth is O(log n).\n• Total space complexity = O(n) + O(log n) = O(n).',
      },
    ],
  },
  {
    id: 'co5-q12',
    co: 'CO5',
    setLabel: 'Practice Set 05',
    slNo: 12,
    ll: 'L-5',
    llName: 'Evaluation',
    topic: 'Polynomial Multiplication (Point-Value)',
    question:
      'Multiply polynomials P(x)=5x3+4x2+3x+6 and Q(x)={(1,3),(2,29),(3,103),(4,249)} in sample representation.',
    finalAnswer: 'R(x) = P(x)·Q(x) in 7-point sample representation (degree 6) is {(0,6), (1,54), (2,1972), (3,19158), (4,100098), (5,366286), (6,1064544)} [equivalent to 20x⁶ + 16x⁵ + 2x⁴ + 21x³ − 2x² − 9x + 6, with Q(x) = 4x³ − 2x + 1].',
    complexity: 'O(n log n) via FFT; O(d) pointwise multiply',
    simulator: 'polynomial-q12',
    steps: [
      {
        title: '1. Pointwise Multiplication at Given Sample Points x = 1, 2, 3, 4',
        body: 'Evaluate P(x) = 5x³ + 4x² + 3x + 6 at x ∈ {1, 2, 3, 4} and multiply R(xᵢ) = P(xᵢ) · Q(xᵢ):',
        table: {
          headers: ['x', 'P(x) = 5x³ + 4x² + 3x + 6', 'Q(x) (given)', 'R(x) = P(x) · Q(x)'],
          rows: [
            ['1', '5(1) + 4(1) + 3(1) + 6 = 18', '3', '18 × 3 = 54'],
            ['2', '5(8) + 4(4) + 3(2) + 6 = 68', '29', '68 × 29 = 1972'],
            ['3', '5(27) + 4(9) + 3(3) + 6 = 186', '103', '186 × 103 = 19158'],
            ['4', '5(64) + 4(16) + 3(4) + 6 = 402', '249', '402 × 249 = 100098'],
          ],
        },
      },
      {
        title: '2. Why 7 Points Are Required (Degree Bound)',
        body: 'P(x) has degree 3 and Q(x) (determined uniquely by 4 sample points) has degree 3. Thus their product R(x) = P(x)·Q(x) has degree 3 + 3 = 6, requiring at least 6 + 1 = 7 sample points to uniquely represent R(x)!',
      },
      {
        title: '3. Recover Q(x) and Extend Sample Representation to 7 Points',
        body: 'Using finite differences on Q(1..4) = {3, 29, 103, 249}:\n• Δ¹Q = {26, 74, 146}, Δ²Q = {48, 72}, Δ³Q = {24} ⇒ leading coeff = 24/3! = 4.\n• Subtracting 4x³ from Q gives {−1, −3, −5, −7} = −2x + 1 ⇒ Q(x) = 4x³ − 2x + 1.\nEvaluating at x = 0, 5, 6:\n• x = 0: P(0)=6, Q(0)=1 ⇒ R(0) = 6\n• x = 5: P(5)=746, Q(5)=491 ⇒ R(5) = 366,286\n• x = 6: P(6)=1248, Q(6)=853 ⇒ R(6) = 1,064,544\n\nComplete 7-point sample representation of R(x):\n{(0,6), (1,54), (2,1972), (3,19158), (4,100098), (5,366286), (6,1064544)}.',
      },
    ],
  },
  {
    id: 'co5-q13',
    co: 'CO5',
    setLabel: 'Practice Set 05',
    slNo: 13,
    ll: 'L-5',
    llName: 'Evaluation',
    topic: 'k-th Smallest in Two Sorted Arrays',
    question:
      'Given two sorted lists of size m and n, present an O(logm+logn) time divide and conquer algorithm to find the k-th smallest element in their union.',
    finalAnswer: 'Compare middle elements A[midA] and B[midB] to eliminate half of A or half of B per step, reducing problem size multiplicatively until a base case (m=0, n=0, or k=1) in O(log m + log n) time.',
    complexity: 'Time: O(log m + log n) · Space: O(log m + log n) stack (or O(1) iterative)',
    steps: [
      {
        title: '1. Divide-and-Conquer Elimination Logic',
        body: 'Let A[lA..rA] (length lenA) and B[lB..rB] (length lenB) be sorted non-decreasingly, seeking the k-th smallest (1-indexed). Pick midA = ⌊lenA / 2⌋ and midB = ⌊lenB / 2⌋ (0-indexed offsets).\n• If midA + midB < k − 1: the k-th element CANNOT be among the smaller half of whichever array has the smaller middle element. Discard A[lA..lA+midA] (and decrement k by midA+1) if A[midA] < B[midB], else discard B[lB..lB+midB].\n• If midA + midB ≥ k − 1: the k-th element CANNOT be among the larger half of whichever array has the larger middle element. Discard the right half of A if A[midA] > B[midB], else discard the right half of B.',
        code: `function kthSmallest(A, lA, rA, B, lB, rB, k):
  if lA > rA: return B[lB + k - 1]
  if lB > rB: return A[lA + k - 1]
  if k == 1:  return min(A[lA], B[lB])

  midA = (rA - lA) >> 1
  midB = (rB - lB) >> 1

  if midA + midB + 1 < k:
    if A[lA + midA] < B[lB + midB]:
      return kthSmallest(A, lA + midA + 1, rA, B, lB, rB, k - midA - 1)
    else:
      return kthSmallest(A, lA, rA, B, lB + midB + 1, rB, k - midB - 1)
  else:
    if A[lA + midA] > B[lB + midB]:
      return kthSmallest(A, lA, lA + midA - 1, B, lB, rB, k)
    else:
      return kthSmallest(A, lA, rA, B, lB, lB + midB - 1, k)`,
      },
      {
        title: '2. Complexity Proof',
        body: 'Every recursive step takes O(1) time and shrinks either lenA or lenB by at least half. A can be halved at most ⌈log₂ m⌉ times and B at most ⌈log₂ n⌉ times before one array becomes empty, giving O(log m + log n) worst-case time.',
      },
    ],
  },
  {
    id: 'co5-q14',
    co: 'CO5',
    setLabel: 'Practice Set 05',
    slNo: 14,
    ll: 'L-3',
    llName: 'Application',
    topic: 'Divide and Conquer Merge',
    question:
      'Design a divide and conquer algorithm to merge two non-decreasing sorted lists A and B into a non-increasing sorted list C.',
    finalAnswer: 'Use recursive binary-search split merge (or tail-recursive max extraction from the ends of A and B) to construct non-increasing list C of size m + n in O(m + n) time.',
    complexity: 'Time: O(m + n) · Space: O(m + n)',
    steps: [
      {
        title: '1. Pure Divide-and-Conquer Binary-Split Merge',
        body: 'To merge non-decreasing A[lA..rA] and B[lB..rB] into non-increasing C starting at index out:\n1. Pick the middle element x = A[midA] (swap roles if A is smaller than B).\n2. Binary search B[lB..rB] to find split index pos where B[lB..pos−1] ≤ x < B[pos..rB].\n3. Because C is non-increasing (largest first), elements strictly larger than x belong BEFORE x in C: recursively merge (A[midA+1..rA], B[pos..rB]) into C[out..], place x, then recursively merge (A[lA..midA−1], B[lB..pos−1]) into the remaining suffix of C.',
        code: `function mergeDescendingDC(A, lA, rA, B, lB, rB, C, outIdx):
  lenA = rA - lA + 1; lenB = rB - lB + 1
  if lenA < lenB:
    return mergeDescendingDC(B, lB, rB, A, lA, rA, C, outIdx)
  if lenA <= 0: return

  midA = (lA + rA) >> 1
  x = A[midA]
  pos = lowerBound(B, lB, rB, x) // first index in B with B[pos] >= x

  rightCount = (rA - midA) + (rB - pos + 1)
  mergeDescendingDC(A, midA + 1, rA, B, pos, rB, C, outIdx)
  C[outIdx + rightCount] = x
  mergeDescendingDC(A, lA, midA - 1, B, lB, pos - 1, C, outIdx + rightCount + 1)`,
      },
      {
        title: '2. Simpler Linear Recursive Reverse-Merge (O(m + n))',
        body: 'Since A and B are non-decreasing, their largest elements sit at the right ends A[m−1] and B[n−1]. Comparing A[i] vs. B[j] from the right, emitting max(A[i], B[j]) to C, and recursing on the remaining prefix merges into C in exact Θ(m + n) time.',
      },
    ],
  },
  {
    id: 'co5-q15',
    co: 'CO5',
    setLabel: 'Practice Set 05',
    slNo: 15,
    ll: 'L-4',
    llName: 'Analysis',
    topic: 'Sorting Comparison',
    question: 'Compare Merge-Sort and Quick-Sort, stating scenarios where one is preferred over the other.',
    finalAnswer: 'Merge Sort guarantees O(n log n) worst-case time and stability (ideal for linked lists, external disk sorting, and strict latency SLAs), while Quick Sort runs in-place with superior cache locality (ideal for in-memory arrays).',
    steps: [
      {
        title: '1. Comparative Matrix',
        body: 'Side-by-side algorithmic analysis of Merge Sort vs. Quick Sort:',
        table: {
          headers: ['Criterion', 'Merge Sort', 'Quick Sort'],
          rows: [
            ['Time (Best / Avg / Worst)', 'Θ(n log n) / Θ(n log n) / Θ(n log n)', 'Θ(n log n) / Θ(n log n) / Θ(n²)'],
            ['Extra Space', 'O(n) auxiliary array (O(1) on linked lists)', 'O(log n) avg recursion stack (in-place)'],
            ['Stability', 'Stable (preserves equal-key order)', 'Unstable (in standard Lomuto/Hoare partition)'],
            ['Divide vs. Combine Work', 'Trivial divide (midpoint), heavy combine (merge)', 'Heavy divide (partition), trivial combine'],
            ['Cache Locality', 'Moderate (out-of-place buffer writes)', 'Excellent (sequential in-place array scans)'],
          ],
        },
      },
      {
        title: '2. When to Prefer Each Algorithm',
        body: '• Prefer Merge Sort when: (1) sorting linked lists (no random access needed, O(1) extra space), (2) sorting huge datasets on disk/tape (External Merge Sort minimizes random seeks), (3) stability is mandatory (multi-key table sorting), or (4) worst-case O(n log n) guarantee is required.\n• Prefer Quick Sort when: (1) sorting large in-memory primitive arrays with tight RAM limits, or (2) maximum average throughput is desired (cache-friendly inner loop, e.g., C++ std::sort / Introsort).',
      },
    ],
  },
  {
    id: 'co5-q16',
    co: 'CO5',
    setLabel: 'Practice Set 05',
    slNo: 16,
    ll: 'L-5',
    llName: 'Evaluation',
    topic: 'Total Inversion Count',
    question:
      'Given array 12,3,20,7,5,16,4,10,8, calculate its total inversion count to quantify how far it is from ascending order.',
    finalAnswer: 'Total inversions = 19 out of C(9,2) = 36 possible pairs (52.78% inverted).',
    complexity: 'O(n log n) via Merge Sort',
    simulator: 'inversions-q16',
    steps: [
      {
        title: '1. Divide-and-Conquer Merge-Sort Trace',
        body: 'Split [12, 3, 20, 7, 5, 16, 4, 10, 8] into Left = [12, 3, 20, 7] and Right = [5, 16, 4, 10, 8]:\n• Left [12, 3, 20, 7] → [12,3] (1 inv: (12,3)), [20,7] (1 inv: (20,7)), merge [3,12] & [7,20] (+1 inv: (12,7)) ⇒ 3 inversions, sorted [3, 7, 12, 20].\n• Right [5, 16, 4, 10, 8] → [5,16] (0), [4,10,8] (1 inv: (10,8)), merge [5,16] & [4,8,10] (+4 inv: (5,4),(16,4),(16,8),(16,10)) ⇒ 5 inversions, sorted [4, 5, 8, 10, 16].\n• Cross-Merge [3, 7, 12, 20] & [4, 5, 8, 10, 16] ⇒ 4<7 (+3), 5<7 (+3), 8<12 (+2), 10<12 (+2), 16<20 (+1) = 11 cross inversions.',
      },
      {
        title: '2. Per-Element Verification & Disorder Quantification',
        body: 'Maximum possible inversions for n = 9 is n(n−1)/2 = 36:',
        table: {
          headers: ['Element', 'Smaller Elements to Its Right', 'Inversions'],
          rows: [
            ['12', '3, 7, 5, 4, 10, 8', '6'],
            ['3', 'None', '0'],
            ['20', '7, 5, 16, 4, 10, 8', '6'],
            ['7', '5, 4', '2'],
            ['5', '4', '1'],
            ['16', '4, 10, 8', '3'],
            ['4', 'None', '0'],
            ['10', '8', '1'],
            ['8', 'None', '0'],
            ['Total', '19 / 36 max pairs = 52.78% disordered', '19'],
          ],
        },
      },
    ],
  },
  {
    id: 'co5-q17',
    co: 'CO5',
    setLabel: 'Practice Set 05',
    slNo: 17,
    ll: 'L-4',
    llName: 'Analysis',
    topic: 'Counting Zeros via Divide and Conquer',
    question:
      'Propose a divide and conquer approach to count the number of 0s in a binary string of n bits, formulate its recurrence, and compare with the naive approach.',
    finalAnswer: 'Split the string at midpoint, recursively count 0s in both halves, and sum: T(n) = 2T(n/2) + O(1) = Θ(n). Asymptotically equal to naive O(n) scan, but uses O(log n) stack space unless parallelized (or O(log n) time if the binary string is sorted).',
    complexity: 'Θ(n) time · O(log n) stack space',
    steps: [
      {
        title: '1. Divide-and-Conquer Algorithm',
        body: 'Recursively bisect the bitstring S[l..r] until single-bit base cases:',
        code: `function countZerosDC(S, l, r):
  if l > r: return 0
  if l == r: return (S[l] == '0') ? 1 : 0
  mid = (l + r) >> 1
  return countZerosDC(S, l, mid) + countZerosDC(S, mid + 1, r)`,
      },
      {
        title: '2. Recurrence Formulation & Solution',
        body: 'Two subproblems of half size plus O(1) addition at combine step:',
        math: 'T(n) = 2·T(n/2) + c,    T(1) = c\nBy Master Theorem Case 1 (a = 2, b = 2, n^{log₂ 2} = n, f(n) = Θ(1) = O(n^{1−ε})):\nT(n) = Θ(n)',
      },
      {
        title: '3. Comparison with Naive Linear Approach',
        body: 'Compare unsorted general bitstrings (and note the special sorted case):',
        table: {
          headers: ['Metric', 'Naive Sequential Scan', 'Divide & Conquer (Unsorted)', 'Bonus: D&C if Sorted (1s then 0s)'],
          rows: [
            ['Time Complexity', 'Θ(n)', 'Θ(n)', 'O(log n) via binary search'],
            ['Auxiliary Space', 'O(1)', 'O(log n) recursion stack', 'O(1) iterative / O(log n) rec'],
            ['Practical Constant Factor', 'Faster (sequential cache, no calls)', 'Higher (~2n−1 function calls)', 'Exponentially faster'],
            ['Parallelizability', 'Sequential', 'Trivially parallel (O(log n) span)', 'Sequential'],
          ],
        },
      },
    ],
  },
];
