
import {AfterViewInit, Component, Input, OnInit, ViewChild} from '@angular/core';
import {CarComponent} from "./car/car.component";
import {RoadComponent} from "./road/road.component";
import { interval, take } from 'rxjs';
import { FinishLineComponent } from './finish-line/finish-line.component';

@Component({
  selector: 'app-concurrent',
  standalone: true,
  imports: [
    CarComponent,
    RoadComponent,
    FinishLineComponent
  ],
  templateUrl: './concurrent.component.html',
  styleUrl: './concurrent.component.scss'
})
export class ConcurrentComponent {
  @ViewChild(CarComponent) carComponent!: CarComponent;
  @Input() color!: string;

  advancement:number = 0;
  test:number = 0;
  interval!:any;

  advanceCar(advancementPercentage: number): void {
    this.carComponent.advanceCar(advancementPercentage);
  }

  // startAutomaticRacing(timeInterval:number) {

  //   // const progress = interval(timeInterval);
    
  //   // const advancement = progress.pipe(take(100));
    
  //   // advancement.subscribe(x => this.advanceCar(x+1));

  //   this.interval = setInterval(() => {
  //     this.advancement+=2;
  //     this.test+=timeInterval;
      
  //     this.carComponent.advanceCar(this.advancement);
  //     if (this.advancement >= 100) {
  //       console.log("TERMINE : "+this.test);
  //       clearInterval(this.interval);
  //     }
  //   },timeInterval);
  // }

  startPlayerTimer() {
    
  }
  
  pausePlayerTimer() {
    clearInterval(this.interval);
  }
  
}
