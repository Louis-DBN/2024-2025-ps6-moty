import { Component } from '@angular/core';

@Component({
  selector: 'app-stats-keywords',
  templateUrl: './stats-keywords.component.html',
  styleUrls: ['./stats-keywords.component.scss']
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
