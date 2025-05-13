import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ViewChild,
  OnInit,
} from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { CarComponent } from "./concurrent/car/car.component";
import { RoadComponent } from "./concurrent/road/road.component";
import { ConcurrentComponent } from "./concurrent/concurrent.component";
import { DictationComponent } from "./dictation/dictation.component";
import { MotyHeaderComponent } from '../header/moty-header/moty-header.component';
import { StartCountdownComponent } from './start-countdown/start-countdown.component';
import { EndScreenComponent } from './end-screen/end-screen.component';

import { SettingsService } from 'src/services/settings.service';
import { Settings } from 'src/models/settings.model';
import { DictationService } from 'src/services/dictation.service';
import { Dictation } from 'src/models/dictation.model';

@Component({
  selector: 'app-race',
  standalone: true,
  imports: [
    CarComponent,
    RoadComponent,
    ConcurrentComponent,
    DictationComponent,
    MotyHeaderComponent,
    StartCountdownComponent,
    EndScreenComponent
  ],
  templateUrl: './race.component.html',
  styleUrl: './race.component.scss'
})
export class RaceComponent implements OnInit, AfterViewInit {
  @ViewChild("countdown") countdown!: StartCountdownComponent;
  @ViewChild("endscreen") endscreen!: EndScreenComponent;
  @ViewChild("player") concurrentPlayer!: ConcurrentComponent;
  @ViewChild("opponent1") opponent1!: ConcurrentComponent;
  @ViewChild("opponent2") opponent2!: ConcurrentComponent;
  @ViewChild("dictation") dictation!: DictationComponent;

  dictContent: string = '';
  interval!: any;
  globalTime: number = 0;
  globalTimeInterval: number = 100;

  opponent1time!: number;
  opponent2time!: number;

  raceSettings!: Settings;

  constructor(
    private settingsService: SettingsService,
    private dictationService: DictationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.settingsService.raceSettings$.subscribe(async (settings: Settings) => {
      this.raceSettings = settings;

      // Charger la dictée correspondante via l'ID
      if (this.raceSettings.dictationId) {
        try {
          const dictation: Dictation = await firstValueFrom(this.dictationService.getDictationById(this.raceSettings.dictationId));
          this.dictContent = dictation.content;
          this.dictation.setContent(this.dictContent);
        } catch (error) {
          console.error("Erreur lors du chargement de la dictée :", error);
        }
      }

      this.setupDictation();
      this.cdr.detectChanges();
    });
  }

  ngAfterViewInit(): void {
    if (this.raceSettings) {
      this.concurrentPlayer.color = this.raceSettings.vehicleColor;
    }
  }

  setupDictation(): void {
    if (!this.raceSettings || !this.dictContent) return;

    this.dictation.setStopOnError(this.raceSettings.stopOnError);
    this.dictation.enableTextFollow(this.raceSettings.enableTextFollow);
    this.dictation.setFontStyle(
      this.raceSettings.fontSize,
      this.raceSettings.fontSpace,
      this.raceSettings.wordSpace,
      this.raceSettings.lineSpace,
      this.raceSettings.fontFamily
    );

    this.startCountdown();
  }

  startCountdown(): void {
    this.countdown.startCountdown();
  }

  startGlobalTimer() {
    this.interval = setInterval(() => {
      this.globalTime += this.globalTimeInterval;

      const opponent1adv = (this.globalTime / this.opponent1time) * 100;
      if (opponent1adv < 100) this.opponent1.advanceCar(opponent1adv);

      const opponent2adv = (this.globalTime / this.opponent2time) * 100;
      if (opponent2adv < 100) this.opponent2.advanceCar(opponent2adv);
    }, this.globalTimeInterval);
  }

  pauseGlobalTimer() {
    clearInterval(this.interval);
  }

  start(): void {
    this.dictation.start();

    const wordCount = this.dictContent.split(" ").length;
    this.opponent1time = (wordCount / this.raceSettings.opponent1Speed) * 60000;
    this.opponent2time = (wordCount / this.raceSettings.opponent2Speed) * 60000;

    this.startGlobalTimer();
  }

  secondsToTime(time: number): string {
    return (
      Math.floor(time / 60000) + ":" +
      ("00" + Math.floor((time / 1000) % 60)).slice(-2) + "." +
      ("000" + (time % 1000)).slice(-3)
    );
  }

  getPlayerPosition(): string {
    if (this.globalTime < this.opponent1time && this.globalTime < this.opponent2time) {
      return "Premier";
    } else if (this.globalTime < this.opponent1time || this.globalTime < this.opponent2time) {
      return "Deuxième";
    } else {
      return "Troisième";
    }
  }

  endRace() {
    this.pauseGlobalTimer();
    const position = this.getPlayerPosition();

    const playerColor = this.concurrentPlayer.color;
    const o1 = this.opponent1.color;
    const o2 = this.opponent2.color;

    if (position === "Premier") {
      this.endscreen.displayPage(this.secondsToTime(this.globalTime), position, playerColor, o1, o2);
    } else if (position === "Deuxième") {
      this.endscreen.displayPage(this.secondsToTime(this.globalTime), position, o1, playerColor, o2);
    } else {
      this.endscreen.displayPage(this.secondsToTime(this.globalTime), position, o1, o2, playerColor);
    }
  }

  advancePlayerCar(advancementPercentage: number): void {
    this.concurrentPlayer.advanceCar(advancementPercentage);
    if (advancementPercentage >= 100) {
      this.endRace();
    }
  }

  onReplayRequested(): void {
    this.dictation.setContent(this.dictContent);
    this.dictation.reset();
    this.globalTime = 0;
    this.endscreen.hidePage();
    this.startCountdown();
  }
}
