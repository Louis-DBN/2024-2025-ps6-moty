
import {AfterViewInit, Component, Input, OnInit, ViewChild} from '@angular/core';
import {CarComponent} from "./car/car.component";
import {RoadComponent} from "./road/road.component";
import { interval, take } from 'rxjs';

@Component({
  selector: 'app-concurrent',
  standalone: true,
  imports: [
    CarComponent,
    RoadComponent
  ],
  templateUrl: './concurrent.component.html',
  styleUrl: './concurrent.component.scss'
})
export class ConcurrentComponent {
  @ViewChild(CarComponent) carComponent!: CarComponent;
  @Input() color!: string;

  advanceCar(advancementPercentage: number): void {
    this.carComponent.advanceCar(advancementPercentage);
  }

  setColor(color:string) {
    this.carComponent.setColor(color); 
  }

  getColor(): string {
    return this.carComponent.getColor();
  }

  startAutomaticRacing(timeInterval:number) {

    const progress = interval(timeInterval);
    
    const advancement = progress.pipe(take(100));
    
    advancement.subscribe(x => this.advanceCar(x+1));
  }
  
}
