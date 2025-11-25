export interface DimensionScore {
  score: number;
  reasoning: string;
}

export interface OrdinanceAnalysis {
  title: string;
  summary: string;
  legislativeMemo: string; // New: Formal printable statement
  dimensions: {
    clarity: DimensionScore;
    precision: DimensionScore; // Inverse of vagueness
    fairness: DimensionScore; // Focus on bias/equity
    flexibility: DimensionScore; // New: Penalties, exceptions, appeals
    societalUtility: DimensionScore;
  };
  overallScore: number;
  redFlags: string[];
  recommendations: string[];
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR',
}