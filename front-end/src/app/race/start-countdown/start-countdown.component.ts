import { AfterViewInit, Component, ElementRef, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { interval, take } from 'rxjs';

@Component({
  selector: 'app-start-countdown',
  standalone: true,
  imports: [],
  templateUrl: './start-countdown.component.html',
  styleUrl: './start-countdown.component.scss'
})
export class StartCountdownComponent implements OnInit{
  
  @Output() countdownOver: EventEmitter<boolean> = new EventEmitter();

  @ViewChild("countdown") countdownDiv !: ElementRef<HTMLDivElement>;

  audio = new Audio();

  ngOnInit(): void {
    this.audio.src = "../../../assets/audio/countdown.mp3";
    this.audio.load();
    this.audio.volume = 0.5;
  }

  async startCountdown() {
    this.countdownDiv.nativeElement.style.setProperty("visibility", "visible");
    this.countdownDiv.nativeElement.textContent = "PRÊT ?";
    
    await this.setNextCountdownValue("3", 1000);
    this.audio.play();
    await this.setNextCountdownValue("2", 1000);
    await this.setNextCountdownValue("1", 1000);
    await this.setNextCountdownValue("PARTEZ !", 1000);
    await this.setNextCountdownValue("", 1000);

    this.countdownDiv.nativeElement.style.setProperty("visibility", "hidden");

    this.countdownOver.emit(true);
  }

  setNextCountdownValue(text: string, delay: number): Promise<void> {
    return new Promise<void>(res => {
      setTimeout(() => {
        this.countdownDiv.nativeElement.textContent = text;
        res();
      }, delay);
    });
  }
  
  ngOnDestroy() {
    this.audio.pause();
    this.audio.currentTime = 0;
  }
}
