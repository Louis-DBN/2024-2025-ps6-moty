export const dictationStatsDetailMock = {
    id: 1,
    name: "Dictée 1 : Les animaux fantastiques",
    theme: "Orthographe & Vitesse",
    date: new Date('2025-03-10'),
    score: 75,
    timeEmitted: 180,
    averageResponseTime: 25,
    totalWords: 80,
    responseAccuracy: 75,
    totalErrors: 20,
    averageErrorTime: 3.2,
    stdDeviationErrorTime: 1.5,
    steps: [
      { stepNumber: 1, responseTime: 24, errorMade: false },
      { stepNumber: 2, responseTime: 28, errorMade: true },
      { stepNumber: 3, responseTime: 23, errorMade: false },
      { stepNumber: 4, responseTime: 26, errorMade: true }
    ]
  };
  