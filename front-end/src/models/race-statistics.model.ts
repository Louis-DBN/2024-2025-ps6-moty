export interface RaceStatistics {
    id: string;
    playerId: string;
    raceContent: string;
    playerContent: string;
    objectiveWpm: number;
    minimumWpm: number;
    date: Date;
    misspelledWords: string[];
    steps: RaceStep[];
  }
  
  export interface RaceStep {
    stepNumber: number;
    nbOfWords: number;
    playerTimerMs: number;
    nbOfErrors: number;
  }
  