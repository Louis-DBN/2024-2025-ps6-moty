export interface DictationStatsDetail {
    id: number;
    name: string;
    theme: string;
    date: Date;
    score: number;
    timeEmitted: number;
    averageResponseTime: number;
    totalWords: number;
    responseAccuracy: number;
    totalErrors: number;
    averageErrorTime: number;
    stdDeviationErrorTime: number;
    steps: StepResult[];
  }
  
  export interface StepResult {
    stepNumber: number;
    responseTime: number;
    errorMade: boolean;
  }
  