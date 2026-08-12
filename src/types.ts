export type InputType = 'tags' | 'emails';

export interface Part {
  id: number;
  partNumber: number;
  count: number;
  items: string[];
}

export interface SplitResult {
  totalItems: number;
  requestedParts: number;
  actualPartsCount: number;
  parts: Part[];
  warning?: string;
  isSplit: boolean;
}

export interface DistributionSummary {
  partNumber: number;
  count: number;
}

export interface TestScenarioResult {
  id: number;
  name: string;
  passed: boolean;
  inputDescription: string;
  expectedDistribution: string;
  actualDistribution: string;
  totalCheck: boolean;
  orderCheck: boolean;
  notes?: string;
}
