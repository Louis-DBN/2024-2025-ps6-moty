import { Component, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js/auto';
import { PlayerService } from 'src/services/player.service';
import { Player } from 'src/models/player.model';
import { RaceStatisticsService } from 'src/services/race-statistics.service';
import { RaceStatistics, RaceStep } from 'src/models/race-statistics.model';
import { StatsProcessor } from 'src/global/stats-processor';

@Component({
  selector: 'app-stats-persona',
  templateUrl: './stats-persona.component.html',
  styleUrls: ['./stats-persona.component.scss']
})
export class StatsPersonaComponent implements OnInit, AfterViewInit {
  playerId!: string;
  player: any = null;

  playerStats : RaceStatistics[] = [];

  statsProcessor!:StatsProcessor;

  averageTotalWpmSpeed: number = 0;
  meanAccuracy: number = 0;
  mostFrequentlyMisspelled: Map<string,number> = new Map<string, number>();
  mostFrequentMisspellDisplay: [string,number][] = [];

  @ViewChild('accuracyCanvas') accuracyCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('speedCanvas') speedCanvas!: ElementRef<HTMLCanvasElement>;
  erreurChart: any;
  tempsChart: any;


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
        console.log("nb of stats : " + this.playerStats.length);
        this.statsProcessor = new StatsProcessor();
        this.updateUI();
      });
    });


  }

  ngAfterViewInit(): void {

  }

  computeAverageTotalWpmSpeed():number {
    if (!this.playerStats) return 0;

    let speedSum:number = 0;

    for (let rs of this.playerStats) {
      speedSum += this.statsProcessor.computeTotalWpmSpeed(rs);
    }

    return speedSum/this.playerStats.length;
  }



  computeMeanAccuracy():number {
    if (!this.playerStats) return 0;

    let accuracySum:number = 0;

    for (let rs of this.playerStats) {
      accuracySum += this.statsProcessor.computeAccuracy(rs);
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


  generateLabels(n:number):string[] {
    const mostRecentStats: string[] = [...this.playerStats]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, n)
      .reverse()
      .map(stat => this.statsProcessor.formatDate(stat.date));
    return mostRecentStats;
  }

  generateAccuracyData(n:number):number[] {
    const mostRecentStats: number[] = [...this.playerStats]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, n)
      .reverse()
      .map(stat => this.statsProcessor.computeAccuracy(stat));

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
          label: "Précision",
          // data: this.enfant.tests.map((t: any) => t.erreurs),
          data: this.generateAccuracyData(n),
          borderColor: '#f87171',
          backgroundColor: 'rgba(248,113,113,0.2)',
          fill: true,
          tension: 0.2
        }]
      },
      options: {
        scales: {
          y: {
            suggestedMin: 0,
            suggestedMax: 100,
            title: {
              display: true,
              text: 'Précision (%)'
            }
          }
        }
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
      .map(stat => this.statsProcessor.computeTotalWpmSpeed(stat));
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
      },
      options: {
        scales: {
          y: {
            title: {
              display: true,
              text: 'Vitesse (Mots/min)'
            }
          }
        }
      }
    });
  }
}
