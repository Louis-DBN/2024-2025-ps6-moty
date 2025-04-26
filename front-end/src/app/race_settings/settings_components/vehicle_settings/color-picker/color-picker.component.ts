import { Component, inject, Input, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ColorSlotComponent } from '../color-slot/color-slot.component';
import { VehiclesColors } from 'src/global/vehicle_colors_enum';

@Component({
  selector: 'app-color-picker',
  standalone: true,
  imports: [ReactiveFormsModule, ColorSlotComponent],
  templateUrl: './color-picker.component.html',
  styleUrl: './color-picker.component.scss'
})
export class ColorPickerComponent implements OnInit {
    @Input()
    control:string = "";
  
    @Input() 
    public form!: FormGroup;

    private viewContainer = inject(ViewContainerRef);

    @ViewChild('slotContainer', { read: ViewContainerRef, static: true }) 
    slotContainerRef!: ViewContainerRef;

    onColorSelected(color:string) {
      this.form.get(this.control)?.setValue(color);
    }

    ngOnInit(): void {
      let colors:Array<string> = Object.values(VehiclesColors)
      for (let i = 0; i < colors.length; i++) {
        let componentRef = this.slotContainerRef.createComponent(ColorSlotComponent);
        componentRef.instance.colorValue = colors[i];

        componentRef.instance.colorPickedEvent.subscribe((color: string) => {
          this.onColorSelected(color);
        });
      }
        
    }
}
