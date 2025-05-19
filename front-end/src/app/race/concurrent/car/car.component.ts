import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { ElementRef} from "@angular/core";

@Component({
  selector: 'app-car',
  standalone: true,
  imports: [],
  templateUrl: './car.component.html',
  styleUrl: './car.component.scss'
})
export class CarComponent implements OnInit {
  @Input()
  color:string = "#FFFFFF";

  constructor(private element: ElementRef) {
  }

  ngOnInit(): void {
    this.setColor(this.color);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['color']) {
      this.setColor(changes['color'].currentValue);
    }
  }

  setColor(color:string) {
    this.color = color;
    this.element.nativeElement.style.setProperty("--car-color", color);
  }

  getColor():string {
    return this.element.nativeElement.style.getPropertyValue("--car-color");
  }

  advanceCar(advancementPercentage: number): void {
    // console.log("Advance Car, percentage :" + advancementPercentage);
    // this.element.nativeElement.style.setProperty("--advancement-percentage", advancementPercentage.toString()+"%");
    // console.log(this.element.nativeElement.style.getPropertyValue("--advancement-percentage"));

    this.element.nativeElement.style.setProperty("left", advancementPercentage.toString()+"%");
  }
}
