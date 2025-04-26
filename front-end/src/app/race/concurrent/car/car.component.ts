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

  carDiv!:HTMLDivElement

  ngOnInit(): void {
    this.carDiv = <HTMLDivElement> document.getElementsByClassName("car")[0];
    this.setColor(this.color);
  }

  setColor(color:string) {
    console.log("testcolor : " + color)
    this.carDiv.style.setProperty('--car-color', color)
    console.log("value : " +this.carDiv.style.getPropertyValue("--car-color"))
  }

  advanceCar(advancementPercentage: number): void {
    console.log("Advance Car, percentage :" + advancementPercentage);
    this.element.nativeElement.style.setProperty("--advancement-percentage", advancementPercentage.toString()+"%");
  }

  @Input()
  color:string = "#FFFFFF";

}
