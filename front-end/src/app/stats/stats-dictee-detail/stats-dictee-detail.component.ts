import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Player } from 'src/models/player.model';
import { RaceStatistics, RaceStep } from 'src/models/race-statistics.model';
import { PlayerService } from 'src/services/player.service';
import { RaceStatisticsService } from 'src/services/race-statistics.service';
import { StatsProcessor } from 'src/global/stats-processor';

@Component({
  selector: 'app-stats-dictee-detail',
  templateUrl: './stats-dictee-detail.component.html',
  styleUrls: ['./stats-dictee-detail.component.scss']
})
export class StatsDicteeDetailComponent implements OnInit {
  playerId!: string;
  statsId!: string;
  statsProcessor!: StatsProcessor

  player!: Player;
  raceStats!: RaceStatistics;

  constructor(
    private route: ActivatedRoute, 
    private playerService: PlayerService,
    private raceStatisticsService: RaceStatisticsService
  ) {}

  ngOnInit(): void {
    this.playerId = this.route.snapshot.paramMap.get('id')!;
    this.statsId = this.route.snapshot.paramMap.get('statsId')!;

    this.playerService.getPlayerById(this.playerId).subscribe(player => {
      this.player = player;
    });

    console.log("player ID = "+this.playerId);

    console.log("stats ID = "+this.statsId);

    this.raceStatisticsService.getStatisticsById(this.statsId).subscribe(playerStats => {
      this.raceStats = playerStats;
      this.statsProcessor = new StatsProcessor();
    });

    
    // if (this.enfantId && this.testsData[this.enfantId]) {
    //   this.test = this.testsData[this.enfantId].find(t => t.id === this.testId);
    // }
  }

  getPlayerPostion(step:RaceStep): string {
    let pos = step.stepNumber;
    let wordSum = 0;
    let timerSum = 0;
    for (let i = 0; i < pos+1; i++) {
      wordSum += this.raceStats.steps[i].nbOfWords;
      timerSum += this.raceStats.steps[i].playerTimerMs;
    }

    let objectiveSpeed = (wordSum/this.raceStats.objectiveWpm)*60*1000
    let minimumSpeed = (wordSum/this.raceStats.minimumWpm)*60*1000

    if (timerSum < objectiveSpeed) {
      return "Premier";
    } else if (timerSum < minimumSpeed ) {
      return "Deuxième";
    } else {
      return "Troisième";
    }
  }

  
}
