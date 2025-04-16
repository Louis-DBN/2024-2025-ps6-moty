import { Component, Input, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FontFamilies } from "src/global/font_families_enum";

@Component({
  selector: 'app-font-family-picker',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './font-family-picker.component.html',
  styleUrl: './font-family-picker.component.scss'
})
export class FontFamilyPickerComponent{
  fonts = FontFamilies

  @Input()
  control: string = "";

  @Input() 
  public form!: FormGroup;

  // ngOnInit() {
  //   const initialValue = this.form.get(this.control)?.value;
  //   if (initialValue !== undefined) {
  //     this.fontSize = initialValue;
  //   }

  //   this.form.get(this.control)?.valueChanges.subscribe(value => {
  //     this.fontSize = value;
  //   });
  // }

}
