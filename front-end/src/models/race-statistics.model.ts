export interface RaceStatistics {
    id: string;
    playerId: string;
    raceContent: string;
    playerContent: string;
    objectiveTimerMs: number;
    minimumTimerMs: number;
    date: Date;
    misspelledWords: string[];
    steps: RaceStep[];
  }
  
  export interface RaceStep {
    stepNumber: number;
    playerTimerMs: number;
    nbOfErrors: number;
  }
  