import { Component } from '@angular/core';

@Component({
  selector: 'app-stats-keywords',
  templateUrl: './stats-keywords.component.html',
  styleUrls: ['./stats-keywords.component.css']
})
export class StatsKeywordsComponent {
  difficultWords: string[] = [
    'parallèle',
    'sympathique',
    'extraordinaire',
    'pneu',
    'accommoder'
  ];
}
