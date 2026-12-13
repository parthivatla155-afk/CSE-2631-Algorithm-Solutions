import { SimulatorKind } from '../types/solutions';
import IntervalSimulator from './simulators/IntervalSimulator';
import HuffmanSimulator from './simulators/HuffmanSimulator';
import MstSimulator from './simulators/MstSimulator';
import CacheSimulator from './simulators/CacheSimulator';
import {
  SingleLinkageClusterLab,
  LatenessComparatorLab,
} from './simulators/ClusterLatenessSimulator';
import {
  KaratsubaLab,
  InversionsLab,
  ClosestPairProofLab,
  PolynomialSampleLab,
} from './simulators/DivideConquerSimulators';

export default function SimulatorRenderer({ kind }: { kind: SimulatorKind }) {
  switch (kind) {
    case 'interval-q1':
      return <IntervalSimulator defaultPreset="q1" defaultStrategy="shortest" />;
    case 'interval-q10':
      return <IntervalSimulator defaultPreset="q10" defaultStrategy="fewest-conflicts" />;
    case 'interval-q16':
      return <IntervalSimulator defaultPreset="q16" defaultStrategy="eft" />;
    case 'huffman-q4':
      return <HuffmanSimulator defaultPreset="q4" />;
    case 'huffman-q9':
      return <HuffmanSimulator defaultPreset="q9" />;
    case 'huffman-q15':
      return <HuffmanSimulator defaultPreset="q15" />;
    case 'mst-q7':
      return <MstSimulator />;
    case 'cache-q12':
      return <CacheSimulator defaultPreset="q12" />;
    case 'cache-q20':
      return <CacheSimulator defaultPreset="q20" />;
    case 'cluster-q13':
      return <SingleLinkageClusterLab />;
    case 'lateness-q14':
      return <LatenessComparatorLab />;
    case 'karatsuba-q4':
      return <KaratsubaLab />;
    case 'inversions-q2':
      return <InversionsLab defaultPreset="q2" />;
    case 'inversions-q8':
      return <InversionsLab defaultPreset="q8" />;
    case 'inversions-q16':
      return <InversionsLab defaultPreset="q16" />;
    case 'closest-pair-q10':
      return <ClosestPairProofLab />;
    case 'polynomial-q12':
      return <PolynomialSampleLab />;
    default:
      return null;
  }
}
