import {Component, Input} from '@angular/core';
import { ElementRef} from "@angular/core";

@Component({
  selector: 'app-car',
  standalone: true,
  imports: [],
  templateUrl: './car.component.html',
  styleUrl: './car.component.scss'
})
export class CarComponent {
  @Input() color!: string;

  constructor(private element: ElementRef) {
  }

  ngOnInit(): void {
    this.element.nativeElement.style.setProperty("--car-color", this.color);
  }

  advanceCar(advancementPercentage: number): void {
    console.log("Advance Car, percentage :" + advancementPercentage);
    this.element.nativeElement.style.setProperty("--advancement-percentage", advancementPercentage.toString()+"%");
  }

}
