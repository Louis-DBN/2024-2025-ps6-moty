import { Component } from '@angular/core';
import { CarComponent} from "./car/car.component";
import { RoadComponent } from "./road/road.component";

@Component({
  selector: 'app-race',
  standalone: true,
  imports: [CarComponent, RoadComponent],
  templateUrl: './race.component.html',
  styleUrl: './race.component.scss'
})
export class RaceComponent {

}
