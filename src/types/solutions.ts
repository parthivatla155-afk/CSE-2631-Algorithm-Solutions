export type CourseOutcome = 'CO4' | 'CO5';
export type LearningLevel = 'L-2' | 'L-3' | 'L-4' | 'L-5' | 'L-6';

export type SimulatorKind =
  | 'interval-q1'
  | 'interval-q10'
  | 'interval-q16'
  | 'huffman-q4'
  | 'huffman-q9'
  | 'huffman-q15'
  | 'mst-q7'
  | 'cache-q12'
  | 'cache-q20'
  | 'cluster-q13'
  | 'lateness-q14'
  | 'karatsuba-q4'
  | 'inversions-q2'
  | 'inversions-q8'
  | 'inversions-q16'
  | 'closest-pair-q10'
  | 'polynomial-q12';

export interface SolutionStep {
  title: string;
  body: string;
  math?: string;
  code?: string;
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface PracticeQuestion {
  id: string;
  co: CourseOutcome;
  setLabel: string;
  slNo: number;
  ll: LearningLevel;
  llName: string;
  topic: string;
  question: string;
  finalAnswer: string;
  complexity?: string;
  note?: string;
  steps: SolutionStep[];
  simulator?: SimulatorKind;
}

export interface CourseOutcomeInfo {
  code: string;
  description: string;
}
