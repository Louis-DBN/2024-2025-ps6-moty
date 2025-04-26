import { Component, Input, OnInit } from '@angular/core';
import { ElementRef} from "@angular/core";

@Component({
  selector: 'app-car',
  standalone: true,
  imports: [],
  templateUrl: './car.component.html',
  styleUrl: './car.component.scss'
})
export class CarComponent implements OnInit {
  constructor(private element: ElementRef) {
  }

  ngOnInit(): void {
    this.setColor(this.color);
  }

  setColor(color:string) {
    this.element.nativeElement.style.setProperty("--car-color", this.color);
  }

  advanceCar(advancementPercentage: number): void {
    console.log("Advance Car, percentage :" + advancementPercentage);
    this.element.nativeElement.style.setProperty("--advancement-percentage", advancementPercentage.toString()+"%");
  }

  @Input()
  color:string = "#FFFFFF";

}
