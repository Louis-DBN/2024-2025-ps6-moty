import { CommonModule } from '@angular/common'; // <-- Ajoute ceci
import { Component, Input, OnChanges, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-wpm-visualizer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './wpm-visualizer.component.html',
  styleUrl: './wpm-visualizer.component.scss'
})
export class WpmVisualizerComponent implements OnChanges, OnDestroy {
  @Input() wpm: number = 10;
  @Input() disabled: boolean = false;
  text = 'Exemple de vitesse';
  chars = this.text.split('');
  activeIndex = 0;
  intervalId: any;

  ngOnChanges() {
    if (this.intervalId) clearInterval(this.intervalId);
    const msPerChar = 60000 / (this.wpm * 5);
    this.intervalId = setInterval(() => {
      this.activeIndex = (this.activeIndex + 1) % this.chars.length;
    }, msPerChar);
  }

  ngOnDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
  }
}