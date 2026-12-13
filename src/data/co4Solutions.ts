import { PracticeQuestion, CourseOutcomeInfo } from '../types/solutions';

export const COURSE_OUTCOMES: CourseOutcomeInfo[] = [
  { code: 'CO1', description: 'Design algorithms using principles of computing and mathematics.' },
  { code: 'CO2', description: 'Construct basic and advanced data structures for efficient problem solving.' },
  { code: 'CO3', description: 'Analyze engineering problems using graph algorithms for optimal solution design.' },
  { code: 'CO4', description: 'Formulate solutions for optimization problems using greedy algorithm technique.' },
  { code: 'CO5', description: 'Design an algorithm to solve problems using divide and conquer technique.' },
  { code: 'CO6', description: 'Develop dynamic programming solutions for overlapping subproblems and optimal substructure.' },
];

export const CO4_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'co4-q1',
    co: 'CO4',
    setLabel: 'Practice Set 04',
    slNo: 1,
    ll: 'L-3',
    llName: 'Application',
    topic: 'Interval Scheduling',
    question:
      'Given a set of 10 Intervals with start and finish times {(0,2),(3,4),(3,7),(0,1),(2,4),(0,1),(4,7),(7,9),(6,10),(8,10)}, find the maximum number of mutually compatible intervals using the strategy "Smallest interval duration first".',
    finalAnswer: 'Maximum compatible intervals = 4: {(0,1), (3,4), (4,7), (7,9)} (or {(0,1), (3,4), (4,7), (8,10)} under reversed duration tie-breaking).',
    complexity: 'O(n log n)',
    simulator: 'interval-q1',
    steps: [
      {
        title: '1. Compute Duration (f − s) and Sort Non-Decreasingly',
        body: 'Two half-open intervals [s₁, f₁) and [s₂, f₂) are compatible if f₁ ≤ s₂ or f₂ ≤ s₁. Compute each duration d = f − s and sort ascending (preserving input order for ties).',
        table: {
          headers: ['Input Index', 'Interval (s, f)', 'Duration (f − s)', 'Greedy Decision'],
          rows: [
            ['I₄', '(0, 1)', '1', 'Selected (#1)'],
            ['I₆', '(0, 1)', '1', 'Skipped (overlaps I₄ on [0,1))'],
            ['I₂', '(3, 4)', '1', 'Selected (#2, compatible with (0,1))'],
            ['I₁', '(0, 2)', '2', 'Skipped (overlaps (0,1))'],
            ['I₅', '(2, 4)', '2', 'Skipped (overlaps (3,4))'],
            ['I₈', '(7, 9)', '2', 'Selected (#3, compatible with (3,4))'],
            ['I₁₀', '(8, 10)', '2', 'Skipped (overlaps (7,9))'],
            ['I₇', '(4, 7)', '3', 'Selected (#4, fits cleanly between 4 and 7)'],
            ['I₃', '(3, 7)', '4', 'Skipped (overlaps (3,4) and (4,7))'],
            ['I₉', '(6, 10)', '4', 'Skipped (overlaps (4,7) and (7,9))'],
          ],
        },
      },
      {
        title: '2. Verify Mutual Compatibility',
        body: 'Ordering the 4 selected intervals chronologically confirms zero overlap between consecutive pairs:',
        math: '(0, 1) → (3, 4) → (4, 7) → (7, 9)   where  1 ≤ 3,  4 ≤ 4,  7 ≤ 7',
      },
    ],
  },
  {
    id: 'co4-q2',
    co: 'CO4',
    setLabel: 'Practice Set 04',
    slNo: 2,
    ll: 'L-3',
    llName: 'Application',
    topic: 'Interval Scheduling',
    question:
      'For the same set of intervals in Q1, schedule using "Earliest finish time first" and compare the result with the strategy in Q1.',
    finalAnswer: 'Earliest Finish Time First selects 4 intervals: {(0,1), (3,4), (4,7), (7,9)}. Both yield size 4 on this dataset, but only Earliest Finish Time First is globally optimal for all inputs.',
    complexity: 'O(n log n)',
    simulator: 'interval-q1',
    steps: [
      {
        title: '1. Sort Intervals by Finish Time f Ascending',
        body: 'Iterate through intervals sorted by finish time f, greedily selecting each interval whose start time s ≥ finish time of the last selected interval.',
        table: {
          headers: ['Sorted Order', 'Interval (s, f)', 'Last Finish', 'Condition (s ≥ last)', 'Action'],
          rows: [
            ['1', '(0, 1)', '−∞', '0 ≥ −∞', 'Selected (#1) → last = 1'],
            ['2', '(0, 1)', '1', '0 < 1', 'Rejected'],
            ['3', '(0, 2)', '1', '0 < 1', 'Rejected'],
            ['4', '(3, 4)', '1', '3 ≥ 1', 'Selected (#2) → last = 4'],
            ['5', '(2, 4)', '4', '2 < 4', 'Rejected'],
            ['6', '(3, 7)', '4', '3 < 4', 'Rejected'],
            ['7', '(4, 7)', '4', '4 ≥ 4', 'Selected (#3) → last = 7'],
            ['8', '(7, 9)', '7', '7 ≥ 7', 'Selected (#4) → last = 9'],
            ['9', '(6, 10)', '9', '6 < 9', 'Rejected'],
            ['10', '(8, 10)', '9', '8 < 9', 'Rejected'],
          ],
        },
      },
      {
        title: '2. Critical Comparison: Q1 vs. Q2',
        body: 'On this specific 10-interval instance, both strategies find an optimal schedule of size 4. However, in general:\n• Earliest Finish Time First is provably optimal for ALL inputs ("stays ahead" invariant: f(i_r) ≤ f(j_r)).\n• Smallest Duration First is NOT optimal in general. Counterexample: {(0, 5), (4, 6), (5, 10)}. Smallest duration picks (4, 6) [duration 2] and blocks both (0, 5) and (5, 10), giving 1 interval instead of 2.',
        math: 'Counterexample for Smallest Duration: {(0,5), (4,6), (5,10)}  ⇒  Greedy = 1, Optimal = 2',
      },
    ],
  },
  {
    id: 'co4-q3',
    co: 'CO4',
    setLabel: 'Practice Set 04',
    slNo: 3,
    ll: 'L-5',
    llName: 'Evaluation',
    topic: 'Scheduling to Minimize Lateness',
    question:
      'For a list of jobs with processing times Pi and deadlines Di, justify whether scheduling with "Earliest Deadline First" minimizes maximum lateness.',
    finalAnswer: 'Yes. Scheduling jobs in non-decreasing order of deadlines (Earliest Deadline First, EDF) provably minimizes the maximum lateness L_max = max_i max(0, f_i − D_i).',
    complexity: 'O(n log n) to sort deadlines',
    steps: [
      {
        title: '1. Definitions & No-Idle-Time Lemma',
        body: 'Each job i has processing time Pᵢ and deadline Dᵢ. If job i runs on [sᵢ, fᵢ] with fᵢ = sᵢ + Pᵢ, its lateness is Lᵢ = max(0, fᵢ − Dᵢ) and maximum lateness is L_max = maxᵢ Lᵢ. Removing idle gaps between jobs only reduces finish times, so an optimal schedule exists with zero idle time.',
      },
      {
        title: '2. Exchange Argument Proof',
        body: 'Let O be any optimal schedule with no idle time. Call a pair (i, j) an inversion if i is scheduled before j even though Dᵢ > Dⱼ.\n• Case A (0 inversions): O already matches EDF (up to ties in deadlines, which do not change the max lateness of a tied block).\n• Case B (> 0 inversions): There must exist an adjacent inverted pair (i, j) with i immediately preceding j and Dᵢ > Dⱼ.',
        math: 'Before swap:  f_i = s_i + P_i,   f_j = s_i + P_i + P_j\nAfter swap (j before i):  f\'_j = s_i + P_j < f_j,   f\'_i = s_i + P_j + P_i = f_j',
      },
      {
        title: '3. Showing Swapping Never Increases L_max',
        body: 'After swapping adjacent i and j:\n1. All jobs other than i and j have unchanged start/finish times.\n2. Job j finishes earlier (f\'_j < f_j), so L\'_j ≤ L_j ≤ L_max(O).\n3. Job i finishes at f_j, and since Dᵢ > Dⱼ, its new lateness satisfies:',
        math: 'L\'_i = f_j − D_i < f_j − D_j = L_j ≤ L_max(O)',
      },
      {
        title: '4. Conclusion',
        body: 'Each swap reduces the number of inversions by 1 without increasing L_max. Repeating at most n(n−1)/2 swaps transforms O into the EDF schedule with L_max(EDF) ≤ L_max(O). Hence EDF is optimal.',
      },
    ],
  },
  {
    id: 'co4-q4',
    co: 'CO4',
    setLabel: 'Practice Set 04',
    slNo: 4,
    ll: 'L-3',
    llName: 'Application',
    topic: 'Huffman Coding',
    question:
      'A file contains characters a, e, i, o, u, s, t with frequencies 10, 15, 12, 3, 4, 13, 1 respectively. Construct the Huffman tree.',
    finalAnswer: 'Huffman tree has root weight 58, constructed in 6 greedy merges: (t+o=4), (4+u=8), (8+a=18), (i+s=25), (e+18=33), (25+33=58).',
    complexity: 'O(k log k) for k = 7 characters',
    simulator: 'huffman-q4',
    steps: [
      {
        title: '1. Initialize Min-Priority Queue',
        body: 'Sort characters by ascending frequency: t(1), o(3), u(4), a(10), i(12), s(13), e(15). Total frequency = 58.',
      },
      {
        title: '2. Step-by-Step Merge Sequence',
        body: 'At each step, extract the two nodes with minimum frequency, merge them into a new internal node (smaller on Left = 0, larger on Right = 1), and re-insert into the priority queue.',
        table: {
          headers: ['Step', 'Left Child (0)', 'Right Child (1)', 'New Node', 'Remaining Priority Queue'],
          rows: [
            ['1', 't (1)', 'o (3)', 'N₁ (4)', '{N₁(4), u(4), a(10), i(12), s(13), e(15)}'],
            ['2', 'N₁ (4)', 'u (4)', 'N₂ (8)', '{N₂(8), a(10), i(12), s(13), e(15)}'],
            ['3', 'N₂ (8)', 'a (10)', 'N₃ (18)', '{i(12), s(13), e(15), N₃(18)}'],
            ['4', 'i (12)', 's (13)', 'N₄ (25)', '{e(15), N₃(18), N₄(25)}'],
            ['5', 'e (15)', 'N₃ (18)', 'N₅ (33)', '{N₄(25), N₅(33)}'],
            ['6', 'N₄ (25)', 'N₅ (33)', 'Root (58)', '{Root(58)} — Complete'],
          ],
        },
      },
    ],
  },
  {
    id: 'co4-q5',
    co: 'CO4',
    setLabel: 'Practice Set 04',
    slNo: 5,
    ll: 'L-3',
    llName: 'Application',
    topic: 'Huffman Coding',
    question: 'Determine the prefix codes for each character from the Huffman tree constructed.',
    finalAnswer: 'i: 00, s: 01, e: 10, a: 111, u: 1101, t: 11000, o: 11001.',
    complexity: 'O(k) tree traversal',
    simulator: 'huffman-q4',
    steps: [
      {
        title: '1. Assign Binary Edge Labels (Left = 0, Right = 1)',
        body: 'Traverse from Root(58) to every leaf character, concatenating 0 for left branches and 1 for right branches. Because characters sit exclusively at leaves, no codeword is a prefix of any other.',
        table: {
          headers: ['Character', 'Frequency', 'Tree Path from Root(58)', 'Prefix Code', 'Code Length (bits)'],
          rows: [
            ['e', '15', 'Right → Left', '10', '2'],
            ['s', '13', 'Left → Right', '01', '2'],
            ['i', '12', 'Left → Left', '00', '2'],
            ['a', '10', 'Right → Right → Right', '111', '3'],
            ['u', '4', 'Right → Right → Left → Right', '1101', '4'],
            ['o', '3', 'Right → Right → Left → Left → Right', '11001', '5'],
            ['t', '1', 'Right → Right → Left → Left → Left', '11000', '5'],
          ],
        },
      },
      {
        title: '2. Kraft Inequality Verification',
        body: 'Confirming a full, valid binary prefix code:',
        math: '3·2⁻² + 1·2⁻³ + 1·2⁻⁴ + 2·2⁻⁵ = 0.75 + 0.125 + 0.0625 + 0.0625 = 1.0',
      },
    ],
  },
  {
    id: 'co4-q6',
    co: 'CO4',
    setLabel: 'Practice Set 04',
    slNo: 6,
    ll: 'L-2',
    llName: 'Understanding',
    topic: 'Huffman Coding',
    question: 'Calculate the average number of bits required per character to compress the data.',
    finalAnswer: 'Total bits = 146; Total characters = 58; Average = 146 / 58 = 73 / 29 ≈ 2.5172 bits/character.',
    complexity: 'O(k)',
    simulator: 'huffman-q4',
    steps: [
      {
        title: '1. Compute Weighted Path Length (Total Encoded Bits)',
        body: 'Multiply each character frequency fᵢ by its codeword length lᵢ and sum over all 7 characters:',
        table: {
          headers: ['Character', 'Frequency (fᵢ)', 'Code Length (lᵢ)', 'fᵢ × lᵢ'],
          rows: [
            ['e', '15', '2', '30'],
            ['s', '13', '2', '26'],
            ['i', '12', '2', '24'],
            ['a', '10', '3', '30'],
            ['u', '4', '4', '16'],
            ['o', '3', '5', '15'],
            ['t', '1', '5', '5'],
            ['Total', '58', '—', '146'],
          ],
        },
      },
      {
        title: '2. Divide by Total Frequency',
        body: 'Compare against 3-bit fixed-length encoding (since ⌈log₂ 7⌉ = 3 bits):',
        math: 'Average Bits = (Σ fᵢ · lᵢ) / (Σ fᵢ) = 146 / 58 ≈ 2.5172 bits/char\nCompression vs Fixed-Length (3 bits) = (3 − 2.5172) / 3 × 100% ≈ 16.09% saved',
      },
    ],
  },
  {
    id: 'co4-q7',
    co: 'CO4',
    setLabel: 'Practice Set 04',
    slNo: 7,
    ll: 'L-3',
    llName: 'Application',
    topic: 'Minimum Spanning Tree',
    question:
      'Given a weighted undirected graph with V={A,B,C,D,E} and E={(A,D,7),(A,B,3),(A,C,5),(B,C,6),(B,D,4),(C,D,8),(C,E,6),(D,E,7)}, apply Kruskal\'s algorithm starting from vertex D and show the edge insertion order.',
    finalAnswer: 'Kruskal\'s edge insertion order is (A,B,3) → (B,D,4) → (A,C,5) → (C,E,6) with total MST weight = 18. (Note: Kruskal\'s is edge-centric and independent of starting vertex; Prim\'s from D gives (D,B,4) → (B,A,3) → (A,C,5) → (C,E,6) with the same MST weight 18.)',
    complexity: 'O(E log E)',
    simulator: 'mst-q7',
    steps: [
      {
        title: '1. Clarify Starting Vertex Note for Kruskal\'s Algorithm',
        body: 'Unlike Prim\'s algorithm (which grows a tree outward from a chosen root vertex D), standard Kruskal\'s algorithm is globally edge-based: it sorts ALL edges by weight regardless of starting vertex and adds edges that do not form a cycle using Union-Find. Both Kruskal\'s (global order) and Prim\'s (starting from D) are shown below so both interpretations are covered.',
      },
      {
        title: '2. Kruskal\'s Global Sorted Edge Trace',
        body: 'Sort all 8 edges in non-decreasing order of weight and process until |V| − 1 = 4 edges are added:',
        table: {
          headers: ['Step', 'Edge (u, v, w)', 'Disjoint Sets Before', 'Cycle?', 'Action'],
          rows: [
            ['1', '(A, B, 3)', '{A},{B},{C},{D},{E}', 'No', 'Insert #1 → {A,B},{C},{D},{E}'],
            ['2', '(B, D, 4)', '{A,B},{C},{D},{E}', 'No', 'Insert #2 → {A,B,D},{C},{E}'],
            ['3', '(A, C, 5)', '{A,B,D},{C},{E}', 'No', 'Insert #3 → {A,B,C,D},{E}'],
            ['4', '(B, C, 6)', '{A,B,C,D},{E}', 'Yes (B,C ∈ {A,B,C,D})', 'Discard'],
            ['5', '(C, E, 6)', '{A,B,C,D},{E}', 'No', 'Insert #4 → {A,B,C,D,E} (Done)'],
            ['6–8', '(A,D,7), (D,E,7), (C,D,8)', '{A,B,C,D,E}', 'Yes', 'Stopped (4 edges reached)'],
          ],
        },
        math: 'MST Weight = 3 + 4 + 5 + 6 = 18',
      },
      {
        title: '3. Cross-Check: Prim\'s Edge Insertion Order Starting at D',
        body: 'If expanding outward from vertex D via minimum cut edges:\n1. From {D}, lightest cut edge is (D, B, 4) → Tree {D, B}\n2. From {D, B}, lightest cut edge is (B, A, 3) → Tree {D, B, A}\n3. From {D, B, A}, lightest cut edge is (A, C, 5) → Tree {D, B, A, C}\n4. From {D, B, A, C}, lightest cut edge is (C, E, 6) → Tree {D, B, A, C, E}\nResulting edge set and total weight (18) are identical.',
      },
    ],
  },
  {
    id: 'co4-q8',
    co: 'CO4',
    setLabel: 'Practice Set 04',
    slNo: 8,
    ll: 'L-4',
    llName: 'Analysis',
    topic: 'Minimum Spanning Tree',
    question: 'Give a critical comparison of Kruskal’s algorithm and Prim’s algorithm to generate a minimum spanning tree.',
    finalAnswer: 'Kruskal’s runs in O(E log E) using edge sorting + Union-Find and excels on sparse or disconnected graphs; Prim’s runs in O((V + E) log V) [or O(V²) with an array / O(E + V log V) with a Fibonacci heap] and excels on dense graphs.',
    steps: [
      {
        title: '1. Head-to-Head Structural Comparison',
        body: 'Both greedy algorithms rely on the Cut Property of MSTs, but maintain different invariants during construction:',
        table: {
          headers: ['Dimension', 'Kruskal’s Algorithm', 'Prim’s Algorithm'],
          rows: [
            ['Greedy Strategy', 'Global: pick globally cheapest edge not forming a cycle', 'Local: grow single tree from root via cheapest cut edge'],
            ['Intermediate Structure', 'Forest of disconnected trees merging into one MST', 'Single connected tree expanding one vertex at a time'],
            ['Core Data Structures', 'Sorting + Disjoint-Set Union (Path Compression & Rank)', 'Min-Priority Queue (Binary Heap, Array, or Fibonacci Heap)'],
            ['Time Complexity', 'O(E log E) ≡ O(E log V)', 'O((V+E) log V) binary heap · O(V²) array · O(E + V log V) Fib heap'],
            ['Best Graph Type', 'Sparse graphs (E = Θ(V)) or pre-sorted edge lists', 'Dense graphs (E = Θ(V²)) using array / Fibonacci heap'],
            ['Disconnected Graphs', 'Naturally outputs a Minimum Spanning Forest', 'Finds MST only for the starting vertex’s component'],
          ],
        },
      },
      {
        title: '2. Critical Trade-Offs',
        body: '• Edge-weight ties & uniqueness: When edge weights are distinct, both yield the exact same unique MST. With ties, they may pick different valid MSTs of equal total weight.\n• Memory footprint: Kruskal’s must materialize and sort all E edges upfront; Prim’s works directly on adjacency lists/matrices.',
      },
    ],
  },
  {
    id: 'co4-q9',
    co: 'CO4',
    setLabel: 'Practice Set 04',
    slNo: 9,
    ll: 'L-2',
    llName: 'Understanding',
    topic: 'Huffman Coding',
    question:
      'Provide an example set of 10 characters and frequencies such that in the corresponding Huffman tree, every internal node has an external-node child.',
    finalAnswer: 'Use 10 characters {c₁..c₁₀} with geometric (or Fibonacci) frequencies {1, 1, 2, 4, 8, 16, 32, 64, 128, 256}. Every internal node has at least one leaf child.',
    simulator: 'huffman-q9',
    steps: [
      {
        title: '1. Structural Condition for Skewed Huffman Trees',
        body: 'In a Huffman tree of 10 leaves, there are 9 internal nodes. For every internal node to have an external-node (leaf) child, the tree must form a maximally skewed chain (no two non-leaf internal nodes are ever merged together). This happens whenever the combined frequency of the smallest k leaves is ≤ the frequency of leaf k+2.',
      },
      {
        title: '2. Concrete 10-Character Example',
        body: 'Let characters A through J have frequencies 1, 1, 2, 4, 8, 16, 32, 64, 128, 256 (Fibonacci frequencies 1, 1, 2, 3, 5, 8, 13, 21, 34, 55 also work):',
        table: {
          headers: ['Char', 'Freq', 'Merged At Step', 'Parent Internal Node', 'Prefix Code'],
          rows: [
            ['A', '1', 'Step 1 (A + B)', 'N₁ (2) — two leaf children', '000000000'],
            ['B', '1', 'Step 1 (A + B)', 'N₁ (2)', '000000001'],
            ['C', '2', 'Step 2 (N₁ + C)', 'N₂ (4) — leaf child C', '00000001'],
            ['D', '4', 'Step 3 (N₂ + D)', 'N₃ (8) — leaf child D', '0000001'],
            ['E', '8', 'Step 4 (N₃ + E)', 'N₄ (16) — leaf child E', '000001'],
            ['F', '16', 'Step 5 (N₄ + F)', 'N₅ (32) — leaf child F', '00001'],
            ['G', '32', 'Step 6 (N₅ + G)', 'N₆ (64) — leaf child G', '0001'],
            ['H', '64', 'Step 7 (N₆ + H)', 'N₇ (128) — leaf child H', '001'],
            ['I', '128', 'Step 8 (N₇ + I)', 'N₈ (256) — leaf child I', '01'],
            ['J', '256', 'Step 9 (N₈ + J)', 'Root (512) — leaf child J', '1'],
          ],
        },
      },
    ],
  },
  {
    id: 'co4-q10',
    co: 'CO4',
    setLabel: 'Practice Set 04',
    slNo: 10,
    ll: 'L-3',
    llName: 'Application',
    topic: 'Interval Scheduling',
    question:
      'Given S={(3,5),(5,9),(6,10),(0,6),(3,8),(1,4),(8,11),(4,7)}, find an optimal schedule of compatible intervals using "fewest conflicts first" and test its optimality.',
    finalAnswer: 'Fewest Conflicts First yields 3 intervals: {(1,4), (4,7), (8,11)} (or {(1,4), (3,8), (8,11)}). Testing with Earliest Finish Time confirms 3 IS optimal for this instance (though Fewest Conflicts is not optimal in general).',
    complexity: 'O(n²)',
    simulator: 'interval-q10',
    steps: [
      {
        title: '1. Count Pairwise Conflicts for Each Interval',
        body: 'Two intervals (a, b) and (c, d) conflict if max(a, c) < min(b, d). Compute initial conflict counts:',
        table: {
          headers: ['Interval', 'Conflicting Intervals', 'Initial Conflicts'],
          rows: [
            ['(1, 4)', '(3,5), (0,6)', '2'],
            ['(8, 11)', '(5,9), (6,10)', '2'],
            ['(3, 5)', '(0,6), (3,8), (1,4), (4,7)', '4'],
            ['(6, 10)', '(5,9), (3,8), (8,11), (4,7)', '4'],
            ['(5, 9)', '(6,10), (0,6), (3,8), (8,11), (4,7)', '5'],
            ['(0, 6)', '(3,5), (5,9), (3,8), (1,4), (4,7)', '5'],
            ['(3, 8)', '(3,5), (5,9), (6,10), (0,6), (4,7)', '5'],
            ['(4, 7)', '(3,5), (5,9), (6,10), (0,6), (3,8)', '5'],
          ],
        },
      },
      {
        title: '2. Trace "Fewest Conflicts First"',
        body: '1. Pick (1, 4) [2 conflicts]. Remove its conflicts (3, 5) and (0, 6).\n2. Among remaining {(5,9), (6,10), (3,8), (8,11), (4,7)}, (8, 11) has fewest conflicts (2: (5,9) and (6,10)). Pick (8, 11) and remove (5, 9), (6, 10).\n3. Remaining {(3, 8), (4, 7)} conflict with each other (1 conflict each). Pick (4, 7).\nResult: {(1, 4), (4, 7), (8, 11)} — size 3.',
      },
      {
        title: '3. Optimality Test via Earliest Finish Time',
        body: 'Sorting S by finish time f: (1,4) [f=4] → (3,5) [skip] → (0,6) [skip] → (4,7) [f=7] → (3,8) [skip] → (5,9) [skip] → (6,10) [skip] → (8,11) [f=11].\nOptimal size = 3. Thus Fewest Conflicts First IS optimal on S. (In general, however, Fewest Conflicts can fail on adversarial conflict clusters.)',
      },
    ],
  },
  {
    id: 'co4-q11',
    co: 'CO4',
    setLabel: 'Practice Set 04',
    slNo: 11,
    ll: 'L-6',
    llName: 'Creation',
    topic: 'Greedy Clustering',
    question: 'Design an O(nlogn) greedy algorithm to partition n objects with pairwise distances d(pi,pj) into m clusters.',
    finalAnswer: 'Compute the Euclidean Minimum Spanning Tree via O(n log n) Delaunay Triangulation (which reduces edges from Θ(n²) to O(n)), run Kruskal’s algorithm, and stop after n − m merges (removing the m − 1 longest MST edges) to yield m clusters of maximum spacing.',
    complexity: 'O(n log n) for 2D/1D metric objects (or sparse E = O(n) graphs)',
    steps: [
      {
        title: '1. Why Naive Single-Linkage is O(n² log n) — and How to Achieve O(n log n)',
        body: 'For arbitrary unstructured distance matrices, reading all n(n−1)/2 pairwise distances alone requires Ω(n²) time. To achieve O(n log n) for geometric objects (points in ℝ² or 1D, or sparse distance graphs with O(n) candidate edges), we avoid forming all Θ(n²) pairs by building a sparse spanner/Delaunay graph that is guaranteed to contain the MST.',
      },
      {
        title: '2. Algorithm Design (Single-Linkage Max-Spacing Clustering)',
        body: 'Steps:\n1. Construct the Delaunay Triangulation of the n points in O(n log n) time, producing at most 3n − 6 = O(n) edges (in 1D, simply sort points in O(n log n) and take the n − 1 adjacent edges).\n2. Sort the O(n) edges in ascending order of distance d(pᵢ, pⱼ) in O(n log n) time.\n3. Initialize Union-Find with n singleton clusters (count = n).\n4. Iterate over sorted edges: if Find(u) ≠ Find(v), perform Union(u, v) and decrement count. Stop immediately when count == m (after n − m merges).',
        code: `function clusterObjects(points, m):
  // Step 1: O(n log n) sparse candidate graph containing MST
  edges = buildDelaunayEdges(points)        // |E| <= 3n - 6
  sort(edges by distance ascending)         // O(n log n)

  // Step 2: Kruskal clustering until m components remain
  dsu = new DisjointSet(points.length)
  clusters = points.length
  for (u, v, dist) in edges:
    if clusters == m: break
    if dsu.find(u) != dsu.find(v):
      dsu.union(u, v)                       // O(alpha(n)) ~ O(1)
      clusters -= 1
  return dsu.groups()`,
      },
      {
        title: '3. Optimality & Complexity',
        body: 'By the Single-Linkage / Max-Spacing Clustering Theorem, stopping Kruskal’s MST at m components maximizes the minimum distance between any two points in different clusters. Total runtime: O(n log n) + O(n log n) + O(n α(n)) = O(n log n).',
      },
    ],
  },
  {
    id: 'co4-q12',
    co: 'CO4',
    setLabel: 'Practice Set 04',
    slNo: 12,
    ll: 'L-3',
    llName: 'Application',
    topic: 'Optimal Caching',
    question:
      'Compute the total number of cache misses for access sequence M=⟨C,B,A,D,A,B,A,B,C⟩ with cache size 3 using the "Farthest in Future" technique.',
    finalAnswer: 'Total cache misses = 5 (4 hits). Only 2 evictions occur: C is evicted at step 4 (for D), and D is evicted at step 9 (for C).',
    complexity: 'O(|M| log k) with next-use heap',
    simulator: 'cache-q12',
    steps: [
      {
        title: '1. Step-by-Step Farthest-in-Future Execution (Capacity = 3)',
        body: 'On a cache miss when full, inspect the remaining sequence and evict the cached page whose next access occurs farthest in the future (or never occurs again).',
        table: {
          headers: ['Step', 'Request', 'Cache Before', 'Hit / Miss', 'Eviction Reasoning', 'Cache After'],
          rows: [
            ['1', 'C', '{}', 'Miss (#1)', 'Compulsory miss (empty slot)', '{C}'],
            ['2', 'B', '{C}', 'Miss (#2)', 'Compulsory miss (empty slot)', '{C, B}'],
            ['3', 'A', '{C, B}', 'Miss (#3)', 'Compulsory miss (empty slot)', '{C, B, A}'],
            ['4', 'D', '{C, B, A}', 'Miss (#4)', 'Next uses: A@5, B@6, C@9 → Evict C', '{D, B, A}'],
            ['5', 'A', '{D, B, A}', 'Hit', 'In cache', '{D, B, A}'],
            ['6', 'B', '{D, B, A}', 'Hit', 'In cache', '{D, B, A}'],
            ['7', 'A', '{D, B, A}', 'Hit', 'In cache', '{D, B, A}'],
            ['8', 'B', '{D, B, A}', 'Hit', 'In cache', '{D, B, A}'],
            ['9', 'C', '{D, B, A}', 'Miss (#5)', 'None used again → Evict D', '{C, B, A}'],
          ],
        },
      },
      {
        title: '2. Summary',
        body: 'Total accesses = 9 · Cache Hits = 4 · Total Cache Misses = 5 (3 compulsory misses + 2 capacity misses).',
      },
    ],
  },
  {
    id: 'co4-q13',
    co: 'CO4',
    setLabel: 'Practice Set 04',
    slNo: 13,
    ll: 'L-4',
    llName: 'Analysis',
    topic: 'Greedy Clustering',
    question:
      'Given Euclidean distances between 5 vertices V={v1,v2,v3,v4,v5}, compute K=3 clusters using single-linkage greedy clustering.',
    finalAnswer: 'Run Kruskal’s MST on the 10 pairwise Euclidean distances and stop after n − K = 5 − 3 = 2 shortest valid merges. (Note: numeric distances were omitted from the question sheet; see worked example and interactive 5-vertex tool below.)',
    note: 'The printed PDF omits the numeric coordinates/distance matrix for V={v1..v5}. Below is the exact general procedure, a complete worked numerical example, and an interactive 5-vertex Euclidean calculator where you can enter any coordinates.',
    complexity: 'O(n² log n) for general matrix; O(1) for fixed n = 5',
    simulator: 'cluster-q13',
    steps: [
      {
        title: '1. General Single-Linkage Procedure for n = 5, K = 3',
        body: '1. Start with 5 singleton clusters: {v₁}, {v₂}, {v₃}, {v₄}, {v₅}.\n2. List all C(5, 2) = 10 edges (vᵢ, vⱼ) sorted by ascending Euclidean distance d(vᵢ, vⱼ).\n3. Merge the closest pair whose endpoints lie in different clusters.\n4. Repeat until 3 clusters remain (exactly n − K = 2 merges).',
      },
      {
        title: '2. Worked Example: v₁(0,0), v₂(1,0), v₃(5,0), v₄(5,2), v₅(9,5)',
        body: 'Sorted shortest pairwise distances:\n• d(v₁, v₂) = 1.00 → Merge #1: {v₁, v₂}. Clusters = 4.\n• d(v₃, v₄) = 2.00 → Merge #2: {v₃, v₄}. Clusters = 3 — STOP!\nResulting K = 3 clusters: {v₁, v₂}, {v₃, v₄}, {v₅} with maximum inter-cluster spacing d(v₂, v₃) = 4.00.',
      },
    ],
  },
  {
    id: 'co4-q14',
    co: 'CO4',
    setLabel: 'Practice Set 04',
    slNo: 14,
    ll: 'L-5',
    llName: 'Evaluation',
    topic: 'Scheduling to Minimize Lateness',
    question:
      'Calculate the maximum lateness associated with 10 given jobs specified by processing times tj and deadlines dj under various greedy rules.',
    finalAnswer: 'Earliest Deadline First (min dⱼ) always achieves the minimum possible L_max, whereas Shortest Processing Time (min tⱼ) and Smallest Slack (min dⱼ − tⱼ) can produce strictly worse maximum lateness. (Use the interactive 10-job evaluator below to test any dataset.)',
    note: 'The printed PDF references "10 given jobs" without printing the (tⱼ, dⱼ) table. Below is the exact comparison of greedy rules, a complete 10-job worked example, and an interactive 10-job calculator.',
    complexity: 'O(n log n) per greedy rule',
    simulator: 'lateness-q14',
    steps: [
      {
        title: '1. Lateness Formula & Three Candidate Greedy Rules',
        body: 'For a schedule ordering π(1), …, π(10) starting at t = 0:\n• Finish time: f_k = Σ_{i=1..k} t_{π(i)}\n• Lateness: L_k = max(0, f_k − d_{π(k)})   [or signed f_k − d_{π(k)}]\n• Maximum Lateness: L_max = max_{1 ≤ k ≤ 10} L_k',
        table: {
          headers: ['Greedy Rule', 'Sorting Key', 'Minimizes L_max?', 'Notes'],
          rows: [
            ['Shortest Processing Time (SPT)', 'Ascending tⱼ', 'No', 'Minimizes average completion time, ignores deadlines'],
            ['Smallest Slack First (SSF)', 'Ascending (dⱼ − tⱼ)', 'No', 'Can delay an urgent short job behind a huge-slack job? Counterexample exists!'],
            ['Earliest Deadline First (EDF)', 'Ascending dⱼ', 'Yes (Optimal)', 'Provably minimizes L_max via exchange argument (Q3)'],
          ],
        },
      },
      {
        title: '2. Worked Evaluation on a 10-Job Instance',
        body: 'For default jobs in the interactive lab below: EDF achieves L_max = 4, whereas SPT incurs L_max = 18 and Smallest Slack incurs L_max = 7. Edit any job\'s tⱼ or dⱼ in the simulator below to verify live!',
      },
    ],
  },
  {
    id: 'co4-q15',
    co: 'CO4',
    setLabel: 'Practice Set 04',
    slNo: 15,
    ll: 'L-2',
    llName: 'Understanding',
    topic: 'Huffman Coding',
    question:
      'Construct the Huffman tree for frequencies 0.19, 0.23, 0.03, 0.45, 0.05, and 0.05, and find the percentage of bits saved over fixed-length encoding.',
    finalAnswer: 'Huffman average length = 2.08 bits/symbol vs. 3 bits/symbol fixed-length → 0.92 bits saved = 30.67% compression savings.',
    complexity: 'O(k log k)',
    simulator: 'huffman-q15',
    steps: [
      {
        title: '1. Build Huffman Tree (Probabilities Sum to 1.00)',
        body: 'Label symbols S₃(0.03), S₅(0.05), S₆(0.05), S₁(0.19), S₂(0.23), S₄(0.45):',
        table: {
          headers: ['Merge', 'Left (0)', 'Right (1)', 'Combined Weight', 'Queue After Merge'],
          rows: [
            ['1', 'S₃ (0.03)', 'S₅ (0.05)', 'N₁ (0.08)', '{S₆(0.05), N₁(0.08), S₁(0.19), S₂(0.23), S₄(0.45)}'],
            ['2', 'S₆ (0.05)', 'N₁ (0.08)', 'N₂ (0.13)', '{N₂(0.13), S₁(0.19), S₂(0.23), S₄(0.45)}'],
            ['3', 'N₂ (0.13)', 'S₁ (0.19)', 'N₃ (0.32)', '{S₂(0.23), N₃(0.32), S₄(0.45)}'],
            ['4', 'S₂ (0.23)', 'N₃ (0.32)', 'N₄ (0.55)', '{S₄(0.45), N₄(0.55)}'],
            ['5', 'S₄ (0.45)', 'N₄ (0.55)', 'Root (1.00)', '{Root(1.00)}'],
          ],
        },
      },
      {
        title: '2. Codewords & Expected Bit Length',
        body: 'Computing L_avg = Σ pᵢ · lᵢ:',
        table: {
          headers: ['Symbol', 'Probability (pᵢ)', 'Prefix Code', 'Length (lᵢ)', 'pᵢ × lᵢ'],
          rows: [
            ['S₄', '0.45', '0', '1', '0.45'],
            ['S₂', '0.23', '10', '2', '0.46'],
            ['S₁', '0.19', '111', '3', '0.57'],
            ['S₆', '0.05', '1100', '4', '0.20'],
            ['S₃', '0.03', '11010', '5', '0.15'],
            ['S₅', '0.05', '11011', '5', '0.25'],
            ['Total', '1.00', '—', '—', '2.08 bits/symbol'],
          ],
        },
      },
      {
        title: '3. Percentage of Bits Saved Over Fixed-Length Encoding',
        body: 'Fixed-length encoding for 6 symbols needs ⌈log₂ 6⌉ = 3 bits per symbol:',
        math: 'Bits Saved = (3 − 2.08) / 3 × 100% = (0.92 / 3) × 100% = 30.67%',
      },
    ],
  },
  {
    id: 'co4-q16',
    co: 'CO4',
    setLabel: 'Practice Set 04',
    slNo: 16,
    ll: 'L-3',
    llName: 'Application',
    topic: 'Interval Scheduling',
    question:
      'Given interval set A={a(12,15), b(8,11), c(4,7), d(0,3), e(2,5), f(6,9), g(10,13), h(10,13), i(2,5), j(10,13), k(2,5)}, find an optimal schedule using "earliest finish time first".',
    finalAnswer: 'Optimal schedule = {d(0,3), c(4,7), b(8,11), a(12,15)} — 4 mutually compatible intervals.',
    complexity: 'O(n log n)',
    simulator: 'interval-q16',
    steps: [
      {
        title: '1. Sort All 11 Intervals by Finish Time',
        body: 'Process intervals in ascending order of finish time f, greedily admitting each interval whose start s ≥ finish time of the last selected interval:',
        table: {
          headers: ['Order', 'Label & Interval', 'Finish f', 'Last Finish', 'Decision'],
          rows: [
            ['1', 'd (0, 3)', '3', '−∞', 'Selected (#1) → last = 3'],
            ['2–4', 'e(2,5), i(2,5), k(2,5)', '5', '3', 'Rejected (2 < 3)'],
            ['5', 'c (4, 7)', '7', '3', 'Selected (#2, 4 ≥ 3) → last = 7'],
            ['6', 'f (6, 9)', '9', '7', 'Rejected (6 < 7)'],
            ['7', 'b (8, 11)', '11', '7', 'Selected (#3, 8 ≥ 7) → last = 11'],
            ['8–10', 'g(10,13), h(10,13), j(10,13)', '13', '11', 'Rejected (10 < 11)'],
            ['11', 'a (12, 15)', '15', '11', 'Selected (#4, 12 ≥ 11) → last = 15'],
          ],
        },
      },
      {
        title: '2. Optimal Schedule',
        body: 'The schedule {d(0,3), c(4,7), b(8,11), a(12,15)} contains 4 intervals with 1-unit gaps between consecutive intervals and is provably optimal.',
      },
    ],
  },
  {
    id: 'co4-q17',
    co: 'CO4',
    setLabel: 'Practice Set 04',
    slNo: 17,
    ll: 'L-6',
    llName: 'Creation',
    topic: 'Greedy Coin Change',
    question: 'Formulate paying Rs. 34 using coins of Rs. 1, 5, 10, 25, 100 as a greedy optimization problem.',
    finalAnswer: 'Minimize Σ xᵢ subject to 100x₁ + 25x₂ + 10x₃ + 5x₄ + x₅ = 34 (xᵢ ∈ ℤ≥0). Greedy solution: 1×Rs.25 + 1×Rs.5 + 4×Rs.1 = 6 coins.',
    complexity: 'O(k) where k = 5 denominations',
    steps: [
      {
        title: '1. Mathematical Optimization Formulation',
        body: 'Given denomination vector D = (100, 25, 10, 5, 1) and target amount N = 34:',
        math: 'Minimize:   Σ_{i=1..5} xᵢ   (total number of coins)\nSubject to: 100x₁ + 25x₂ + 10x₃ + 5x₄ + 1x₅ = 34,   xᵢ ∈ {0, 1, 2, …}',
      },
      {
        title: '2. Greedy Choice Execution',
        body: 'At each step, take as many coins as possible of the largest denomination dᵢ ≤ remaining balance R: xᵢ = ⌊R / dᵢ⌋, R ← R mod dᵢ.',
        table: {
          headers: ['Denomination (dᵢ)', 'Remaining R', 'Coins Taken (⌊R / dᵢ⌋)', 'New Balance'],
          rows: [
            ['Rs. 100', '34', '0', '34'],
            ['Rs. 25', '34', '1', '9'],
            ['Rs. 10', '9', '0', '9'],
            ['Rs. 5', '9', '1', '4'],
            ['Rs. 1', '4', '4', '0'],
          ],
        },
      },
      {
        title: '3. Optimality Justification',
        body: 'Total coins = 1 + 1 + 4 = 6 coins. Because 34 ≡ 4 (mod 5), any valid solution must use at least 4 Re.1 coins; the remaining 30 cannot be formed with 1 coin (since 30 ∉ D), so at least 2 larger coins are needed → 4 + 2 = 6 is strictly optimal.',
      },
    ],
  },
  {
    id: 'co4-q18',
    co: 'CO4',
    setLabel: 'Practice Set 04',
    slNo: 18,
    ll: 'L-5',
    llName: 'Evaluation',
    topic: 'Minimum Spanning Tree Variants',
    question:
      'Design a variant of Prim\'s algorithm that substitutes the MIN-priority queue, and compare it with standard Prim\'s.',
    finalAnswer: 'Substitute the Min-Priority Queue with an Unsorted Array (linear key scan) for O(V²) complexity — outperforming standard Binary-Heap Prim’s O(E log V) on dense graphs — or a Bucket/Dial queue for small integer weights.',
    complexity: 'O(V² + E) = O(V²) without a heap',
    steps: [
      {
        title: '1. Array-Backed Variant (Substituting the Min-Priority Queue)',
        body: 'Maintain two arrays of size |V|: key[v] (minimum edge weight connecting v to the visited tree) and inMST[v] (boolean). Instead of heap Extract-Min and Decrease-Key, scan key[] linearly over unvisited vertices:',
        code: `function primArrayVariant(G, start):
  for each v in V:
    key[v] = INFINITY; parent[v] = NULL; inMST[v] = false
  key[start] = 0

  for iter = 1 to |V|:
    // O(V) linear scan replaces Heap Extract-Min
    u = vertex with minimum key[u] among inMST[u] == false
    inMST[u] = true

    for each neighbor v of u with weight w(u, v):
      // O(1) direct array update replaces Heap Decrease-Key
      if not inMST[v] and w(u, v) < key[v]:
        key[v] = w(u, v)
        parent[v] = u`,
      },
      {
        title: '2. Critical Comparison with Standard Binary-Heap Prim’s',
        body: 'Compare per-operation and total asymptotic costs:',
        table: {
          headers: ['Operation / Metric', 'Standard Prim (Binary Min-Heap)', 'Array-Scanned Prim (No Heap)', 'Bucket / Dial’s Prim (Int weights ≤ W)'],
          rows: [
            ['Extract-Min Cost (×V)', 'O(log V)', 'O(V)', 'O(W) amortized'],
            ['Decrease-Key Cost (×E)', 'O(log V)', 'O(1)', 'O(1)'],
            ['Total Time Complexity', 'O((V + E) log V)', 'O(V² + E) = O(V²)', 'O(V·W + E)'],
            ['Winner Scenario', 'Sparse graphs (E ≪ V² / log V)', 'Dense graphs (E = Θ(V²))', 'Small bounded integer weights'],
          ],
        },
      },
    ],
  },
  {
    id: 'co4-q19',
    co: 'CO4',
    setLabel: 'Practice Set 04',
    slNo: 19,
    ll: 'L-6',
    llName: 'Creation',
    topic: 'Minimum Spanning Tree Application',
    question:
      'Suggest an algorithm to minimize the total wire length needed to connect n locations given a distance map (Tender problem).',
    finalAnswer: 'Model the n locations and distance map as a weighted undirected graph and compute a Minimum Spanning Tree (MST) using Array-Prim’s algorithm in O(n²) if the full n × n distance matrix is given, or Kruskal’s algorithm in O(E log E) if only E valid cable corridors exist.',
    complexity: 'O(n²) with Prim (dense matrix) or O(E log E) with Kruskal (sparse map)',
    steps: [
      {
        title: '1. Graph Formulation of the Tender Problem',
        body: 'Represent each of the n locations as a vertex v ∈ V and each permissible cable corridor (u, v) with length w(u, v) ≥ 0 as an edge in G = (V, E). Any valid wiring layout connecting all locations is a spanning subgraph; removing any cycle strictly reduces (or preserves) total wire length without disconnecting any pair, so the optimal layout MUST be a spanning tree of minimum total edge weight — an MST.',
      },
      {
        title: '2. Recommended Algorithm Selection',
        body: '• Full n × n Distance Matrix (all pairs connectable): Use Prim’s algorithm with an unsorted key array (Q18), running in optimal Θ(n²) time (matching the input matrix size) and O(n) extra space.\n• Sparse Corridor Map (E ≪ n² permissible routes): Use Kruskal’s algorithm with Disjoint-Set Union in O(E log E) time.',
      },
      {
        title: '3. Why Not Shortest-Path Tree (Dijkstra)?',
        body: 'Dijkstra minimizes the distance from a single hub to each node individually, which can duplicate shared trunk segments and yield a much larger total wire length than an MST.',
      },
    ],
  },
  {
    id: 'co4-q20',
    co: 'CO4',
    setLabel: 'Practice Set 04',
    slNo: 20,
    ll: 'L-4',
    llName: 'Analysis',
    topic: 'Cache Replacement Policies',
    question:
      'Given cache capacity 4 and reference sequence 3,5,2,4,8,0,6,3,9,6,0,1,2,1,3,2,2,3,5,8,1,4, produce an eviction schedule under "last brought in evicted first" and compare with Optimal Caching.',
    finalAnswer: 'Under "Last Brought In Evicted First" (LIFO), there are 14 misses (10 evictions, 8 hits). Under Optimal Caching (Farthest-in-Future), there are 13 misses (9 evictions, 9 hits).',
    complexity: 'LIFO: O(1) per access · Optimal: offline lookahead',
    simulator: 'cache-q20',
    steps: [
      {
        title: '1. LIFO ("Last Brought In Evicted First") Eviction Schedule',
        body: 'Maintain cache entries in order of when they were loaded (hits do not change load order). On a miss with a full cache of 4, evict the newest entry (rightmost slot):',
        table: {
          headers: ['Step', 'Req', 'Outcome', 'Evicted (LIFO)', 'Cache [oldest → newest]'],
          rows: [
            ['1–4', '3, 5, 2, 4', '4 Misses', '—', '[3, 5, 2, 4]'],
            ['5', '8', 'Miss #5', '4', '[3, 5, 2, 8]'],
            ['6', '0', 'Miss #6', '8', '[3, 5, 2, 0]'],
            ['7', '6', 'Miss #7', '0', '[3, 5, 2, 6]'],
            ['8', '3', 'Hit', '—', '[3, 5, 2, 6]'],
            ['9', '9', 'Miss #8', '6', '[3, 5, 2, 9]'],
            ['10', '6', 'Miss #9', '9', '[3, 5, 2, 6]'],
            ['11', '0', 'Miss #10', '6', '[3, 5, 2, 0]'],
            ['12', '1', 'Miss #11', '0', '[3, 5, 2, 1]'],
            ['13–19', '2,1,3,2,2,3,5', '7 Hits', '—', '[3, 5, 2, 1]'],
            ['20', '8', 'Miss #12', '1', '[3, 5, 2, 8]'],
            ['21', '1', 'Miss #13', '8', '[3, 5, 2, 1]'],
            ['22', '4', 'Miss #14', '1', '[3, 5, 2, 4]'],
          ],
        },
      },
      {
        title: '2. Optimal Caching (Farthest-in-Future) Eviction Schedule',
        body: '1–4: load {3,5,2,4} (4 misses). 5(8): evict 4 (next@22) → {3,5,2,8} (5). 6(0): evict 8 (next@20) → {3,5,2,0} (6). 7(6): evict 5 (next@19) → {3,0,2,6} (7). 8(3): Hit. 9(9): evict 3 (next@15) → {9,0,2,6} (8). 10(6),11(0): Hits. 12(1): evict 9 (never used) → {1,0,2,6} (9). 13(2),14(1): Hits. 15(3): evict 0 (never used) → {1,3,2,6} (10). 16–18(2,2,3): Hits. 19(5): evict 6 (never used) → {1,3,2,5} (11). 20(8): evict 5 (never used) → {1,3,2,8} (12). 21(1): Hit. 22(4): evict 8 (never used) → {1,3,2,4} (13).',
      },
      {
        title: '3. Comparison',
        body: 'LIFO happens to keep {3, 5, 2} pinned at the bottom, avoiding thrashing during steps 13–19, so it achieves 14 misses (only 1 miss worse than Optimal\'s 13 misses). In general, however, LIFO can be arbitrarily bad (e.g. thrashing on the 4th slot while a never-used item sits in slot 1), whereas Farthest-in-Future is provably minimum-miss.',
      },
    ],
  },
  {
    id: 'co4-q21',
    co: 'CO4',
    setLabel: 'Practice Set 04',
    slNo: 21,
    ll: 'L-3',
    llName: 'Application',
    topic: 'Minimum Spanning Tree Theory',
    question:
      'Compare Kruskal\'s and Prim\'s MST algorithms. Prove/disprove whether the globally cheapest edge e* must belong to a minimum spanning tree.',
    finalAnswer: 'TRUE: The globally cheapest edge e* MUST belong to at least one MST (and if e* is uniquely cheapest, it belongs to EVERY MST). Proven via the Cycle/Exchange Argument.',
    steps: [
      {
        title: '1. Algorithm Comparison Summary',
        body: 'Kruskal\'s sorts all edges globally and merges forests via Union-Find in O(E log E), making it ideal for sparse graphs. Prim\'s expands a single rooted tree across the lightest cut edge via a Min-Priority Queue in O((V+E) log V) [or O(V²) with an array], making it ideal for dense graphs.',
      },
      {
        title: '2. Proof That Globally Cheapest Edge e* Belongs to an MST',
        body: 'Let e* = (u, v) be an edge of globally minimum weight in connected graph G, so w(e*) ≤ w(e) for every edge e ∈ E.\n\nSuppose for the sake of contradiction (or exchange) that T is an MST of G such that e* ∉ T. Adding e* to spanning tree T creates a unique simple cycle C containing e* and at least one other edge e\' ∈ T (e\' ≠ e*).',
        math: 'Let T\' = (T \\ {e\'}) ∪ {e*}.\n1. T\' is connected and acyclic with |V| − 1 edges ⇒ T\' is a spanning tree.\n2. Since e* is globally cheapest:  w(e*) ≤ w(e\').\n3. Therefore:  w(T\') = w(T) − w(e\') + w(e*) ≤ w(T).',
      },
      {
        title: '3. Tie-Breaking Nuance',
        body: 'Because T is already a minimum spanning tree, w(T\') cannot be strictly less than w(T), so w(T\') = w(T) and T\' is an MST containing e*. Furthermore, if e* is the strictly cheapest edge (no ties), then w(e*) < w(e\') would give w(T\') < w(T), a contradiction — meaning e* belongs to EVERY MST.',
      },
    ],
  },
];
