
import {Component, Input, ViewChild} from '@angular/core';
import {CarComponent} from "./car/car.component";
import {RoadComponent} from "./road/road.component";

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
}
