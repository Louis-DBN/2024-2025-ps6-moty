import { Component, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js/auto';
import { PlayerService } from 'src/services/player.service';
import { Player } from 'src/models/player.model';
import { RaceStatisticsService } from 'src/services/race-statistics.service';
import { RaceStatistics, RaceStep } from 'src/models/race-statistics.model';

@Component({
  selector: 'app-stats-persona',
  templateUrl: './stats-persona.component.html',
  styleUrls: ['./stats-persona.component.css']
})
export class StatsPersonaComponent implements OnInit, AfterViewInit {
  playerId!: string;
  player: any = null;

  playerStats : RaceStatistics[] = [];

  averageTotalWpmSpeed: number = 0;
  meanAccuracy: number = 0;
  mostFrequentlyMisspelled: Map<string,number> = new Map<string, number>();
  mostFrequentMisspellDisplay: [string,number][] = [];

  @ViewChild('accuracyCanvas') accuracyCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('speedCanvas') speedCanvas!: ElementRef<HTMLCanvasElement>;
  erreurChart: any;
  tempsChart: any;

  // enfants = [
  //   {
  //     id: 'clemence',
  //     nom: 'Clémence',
  //     age: 10,
  //     classe: 'CM1',
  //     troubles: 'Dyslexie, Dysorthographie',
  //     citation: "Si c’est pas amusant, j’en veux pas !",
  //     but: "Devenir pilote de course",
  //     photo: 'assets/images/clemence.png',
  //     tests: [
  //       { id: 1, nom: 'Dictée 1', date: '10 mars', tempsReel: 150, tempsParfait: 130, erreurs: 2, motsDifficiles: ['parallèle', 'sympathique'] },
  //       { id: 2, nom: 'Dictée 2', date: '12 mars', tempsReel: 155, tempsParfait: 135, erreurs: 3, motsDifficiles: ['bureau', 'accessoire'] },
  //       { id: 3, nom: 'Dictée 3', date: '15 mars', tempsReel: 180, tempsParfait: 160, erreurs: 5, motsDifficiles: ['extraordinaire', 'accélération'] },
  //       { id: 4, nom: 'Dictée 4', date: '20 mars', tempsReel: 140, tempsParfait: 125, erreurs: 1, motsDifficiles: ['communication'] }
  //     ]
  //   },
  //   {
  //     id: 'bastien',
  //     nom: 'Bastien',
  //     age: 6,
  //     classe: 'CP',
  //     troubles: 'TSA',
  //     citation: "J’aime jouer, mais c’est mieux quand on m’explique bien !",
  //     but: "Communiquer comme il veut",
  //     photo: 'assets/images/bastien.png',
  //     tests: [
  //       { id: 1, nom: 'Dictée 1', date: '11 mars', tempsReel: 160, tempsParfait: 130, erreurs: 3, motsDifficiles: ['cartable', 'ordinateur'] },
  //       { id: 2, nom: 'Dictée 2', date: '13 mars', tempsReel: 170, tempsParfait: 140, erreurs: 4, motsDifficiles: ['récréation', 'styliste'] },
  //       { id: 3, nom: 'Dictée 3', date: '16 mars', tempsReel: 190, tempsParfait: 160, erreurs: 6, motsDifficiles: ['chevaux', 'extraordinaire'] },
  //       { id: 4, nom: 'Dictée 4', date: '21 mars', tempsReel: 150, tempsParfait: 125, erreurs: 2, motsDifficiles: ['travail', 'motivation'] }
  //     ]
  //   }
  // ];

  constructor(
    private route: ActivatedRoute,
    private playerService: PlayerService,
    private raceStatisticsService: RaceStatisticsService
  ) {}

   updateUI() {
    console.log("STARTS INIT VIEW")
    this.updateAverageTotalWpmSpeed();
    this.updateMeanAccuracy();
    this.updateMostFrequentlyMisspelled();
    this.createAccuracyGraph(5);
    this.createSpeedGraph(5);
  }


  ngOnInit(): void {
    this.playerId = this.route.snapshot.paramMap.get('id')!;


    this.playerService.getPlayerById(this.playerId).subscribe(player => {
      this.player = player;

      this.raceStatisticsService.getStatisticsByPlayerId(this.playerId).subscribe(playerStats => {
        this.playerStats = playerStats;
        console.log("NUMBER OF STATS : "+this.playerStats.length);
        for(let s of this.playerStats) {
          console.log(s.playerContent);
        }
        this.updateUI();
      });
    });

    
  }

  ngAfterViewInit(): void {
    
  }

  computeTotalTimeMs(rs:RaceStatistics):number {
    let timeSum:number = 0
    for (let step of rs.steps) {
      timeSum += step.playerTimerMs;
    }
    return timeSum;
  }

  computeTotalNbWords(rs:RaceStatistics):number {
    return rs.raceContent.split(" ").length;
  }

  computeTotalWpmSpeed(rs:RaceStatistics):number {
    return this.computeTotalNbWords(rs) / (this.computeTotalTimeMs(rs)/(1000*60)) // We put the time in minutes
  }

  computeAverageTotalWpmSpeed():number {
    if (!this.playerStats) return 0;

    let speedSum:number = 0;
    
    for (let rs of this.playerStats) {
      speedSum += this.computeTotalWpmSpeed(rs);
    }

    return speedSum/this.playerStats.length;
  }

  computeAccuracy(rs:RaceStatistics):number {
    return ((this.computeTotalNbWords(rs) - rs.misspelledWords.length)/ this.computeTotalNbWords(rs)) * 100;
  }

  computeMeanAccuracy():number {
    if (!this.playerStats) return 0;
    
    let accuracySum:number = 0;
    
    for (let rs of this.playerStats) {
      accuracySum += this.computeAccuracy(rs);
    }

    return accuracySum/this.playerStats.length;
  }

  updateMeanAccuracy() {
    this.meanAccuracy = Math.round(this.computeMeanAccuracy() * 10)/10;
  }

  updateAverageTotalWpmSpeed() {
    this.averageTotalWpmSpeed = Math.round(this.computeAverageTotalWpmSpeed() * 10)/10 ;
  }

  computeMostFrequentlyMisspelled() {
    for (let rs of this.playerStats) {
      for (let word of rs.misspelledWords) {
        this.mostFrequentlyMisspelled.set(word, (this.mostFrequentlyMisspelled.get(word) ?? 0) + 1)
      }
    }
  }

  updateMostFrequentlyMisspelled() {
    this.computeMostFrequentlyMisspelled();
    this.mostFrequentMisspellDisplay = Array.from(this.mostFrequentlyMisspelled).sort((a, b) =>b[1] - a[1]);
  }

    // if (this.player && this.player.tests) {
    //   const motsCounter: Record<string, number> = {};
    //   let totalErreursLocal = 0;
    //   let totalTempsLocal = 0;

    //   for (const test of this.enfant.tests) {
    //     totalTempsLocal += test.tempsReel;
    //     totalErreursLocal += test.erreurs;

    //     for (const mot of test.motsDifficiles) {
    //       motsCounter[mot] = (motsCounter[mot] || 0) + 1;
    //     }
    //   }

    //   this.totalTemps = Math.round(totalTempsLocal / 60);
    //   this.totalErreurs = totalErreursLocal;
    //   this.moyenneErreurs = parseFloat((totalErreursLocal / this.enfant.tests.length).toFixed(2));

    //   this.motsFrequents = Object.entries(motsCounter)
    //     .map(([mot, count]) => ({ mot, count }))
    //     .sort((a, b) => b.count - a.count)
    //     .slice(0, 5);
    // }
    // }
  // }

  // ngAfterViewInit(): void {
  //   if (this.player && this.enfant.tests) {
  //     this.creerGraphiqueErreurs();
  //     this.creerGraphiqueTemps();
  //   }
  // }
  generateLabels(n:number):string[] {
    const mostRecentStats: string[] = [...this.playerStats]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, n)
      .reverse()
      .map(stat =>
        new Date(stat.date).toLocaleString('fr-FR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      );
    return mostRecentStats;
  }

  generateAccuracyData(n:number):number[] {
    const mostRecentStats: number[] = [...this.playerStats]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, n)
      .reverse()
      .map(stat => this.computeAccuracy(stat));

    console.log(mostRecentStats);
    return mostRecentStats;
  }


  createAccuracyGraph(n:number) {
    const ctx = this.accuracyCanvas.nativeElement.getContext('2d');
    this.erreurChart = new Chart(ctx!, {
      type: 'line',
      data: {
        labels: this.generateLabels(n), //this.player.tests.map((t: any) => t.nom),
        datasets: [{
          label: "Précision sur les 5 dernières dictées",
          // data: this.enfant.tests.map((t: any) => t.erreurs),
          data: this.generateAccuracyData(n),
          borderColor: '#f87171',
          backgroundColor: 'rgba(248,113,113,0.2)',
          fill: true,
          tension: 0.2
        }]
      }
    });
  }

  generateObjectiveWpmData(n:number):number[] {
    const mostRecentStats: number[] = [...this.playerStats]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, n)
      .reverse()
      .map(stat => stat.objectiveWpm);
    console.log(mostRecentStats);
    return mostRecentStats;
  }

  generateMinimumWpmData(n:number):number[] {
    const mostRecentStats: number[] = [...this.playerStats]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, n)
      .reverse()
      .map(stat => stat.minimumWpm);
    console.log(mostRecentStats);
    return mostRecentStats;
  }

  generatePlayerWpmData(n:number):number[] {
    const mostRecentStats: number[] = [...this.playerStats]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, n)
      .reverse()
      .map(stat => this.computeTotalWpmSpeed(stat));
    console.log(mostRecentStats);
    return mostRecentStats;
  }

  createSpeedGraph(n:number) {
    const ctx = this.speedCanvas.nativeElement.getContext('2d');
    this.tempsChart = new Chart(ctx!, {
      type: 'line',
      data: {
        labels: this.generateLabels(n),
        datasets: [
          {
            label: 'Vitesse du joueur',
            data: this.generatePlayerWpmData(n),
            borderColor: '#F59E0B',
            backgroundColor: 'rgba(245, 158, 11, 0.2)',
            fill: true,
            tension: 0.2
          },
          {
            label: 'Vitesse objectif',
            data: this.generateObjectiveWpmData(n),
            borderColor: '#3B82F6',
            backgroundColor: 'rgba(59, 130, 246, 0.2)',
            fill: true,
            tension: 0.2
          },
          {
            label: 'Vitesse minimum',
            data: this.generateMinimumWpmData(n),
            borderColor: '#EF4444',
            backgroundColor: 'rgba(239, 68, 68, 0.2)',
            fill: true,
            tension: 0.2
          }
          
        ]
      }
    });
  }
}
