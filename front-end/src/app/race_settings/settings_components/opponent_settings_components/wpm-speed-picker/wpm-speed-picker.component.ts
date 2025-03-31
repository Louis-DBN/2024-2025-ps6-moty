import { Component, Input, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-wpm-speed-picker',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './wpm-speed-picker.component.html',
  styleUrl: './wpm-speed-picker.component.scss'
})
export class WpmSpeedPickerComponent implements OnInit{
  @Input()
  title: string = "";

  @Input()
  control: string = "";

  @Input() 
  public form!: FormGroup;
  
  wordsPerMinute:number = 20;

  ngOnInit() {
    this.form.get(this.control)?.valueChanges.subscribe(value => {
      this.wordsPerMinute = value;
    });
  }
}
