import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CarComponent } from 'src/app/race/concurrent/car/car.component';

@Component({
  selector: 'app-vehicle-preview',
  standalone: true,
  imports: [ReactiveFormsModule, CarComponent],
  templateUrl: './vehicle-preview.component.html',
  styleUrl: './vehicle-preview.component.scss'
})
export class VehiclePreviewComponent implements OnInit{
    @Input()
    control: string = "";
  
    @Input() 
    public form!: FormGroup;

    @ViewChild('carComponent') carComponent!: CarComponent;
  
    ngOnInit() {   
      
    }

    ngAfterViewInit() {
      // Safe to access child component methods here
      const initialValue = this.form.get(this.control)?.value;
      if (initialValue !== undefined) {
        this.carComponent.setColor(initialValue);
        console.log(initialValue)
      }

      this.form.get(this.control)?.valueChanges.subscribe(value => {
        this.carComponent.setColor(value);
      });
    }
}
