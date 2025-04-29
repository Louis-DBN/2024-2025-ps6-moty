import { Component, ViewChild } from '@angular/core';
import { CarComponent } from '../concurrent/car/car.component';

@Component({
  selector: 'app-podium',
  standalone: true,
  imports: [CarComponent],
  templateUrl: './podium.component.html',
  styleUrl: './podium.component.scss'
})
export class PodiumComponent {
  @ViewChild("first") first!:CarComponent;
  @ViewChild("second") second!:CarComponent;
  @ViewChild("third") third!:CarComponent;

  setPositionColors(first:string, second:string, third:string) {
    this.first.setColor(first);
    this.second.setColor(second);
    this.third.setColor(third);
  }
}
