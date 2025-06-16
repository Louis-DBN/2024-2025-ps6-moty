import { Component } from '@angular/core';

@Component({
  selector: 'app-stats-table',
  templateUrl: './stats-table.component.html',
  styleUrls: ['./stats-table.component.scss']
})
export class StatsTableComponent {
  stats = [
    {
      id: 1,
      nom: 'Dictée 1',
      date: '10 mars',
      difficulte: 'Difficile',
      tempsClemence: 167,
      tempsParfait: 140,
      tempsMinimal: 180,
      erreurs: 4
    },
    {
      id: 2,
      nom: 'Dictée 2',
      date: '12 mars',
      difficulte: 'Moyen',
      tempsClemence: 155,
      tempsParfait: 130,
      tempsMinimal: 170,
      erreurs: 2
    },
    {
      id: 3,
      nom: 'Dictée 3',
      date: '15 mars',
      difficulte: 'Facile',
      tempsClemence: 140,
      tempsParfait: 125,
      tempsMinimal: 165,
      erreurs: 1
    }
  ];

  getPerformance(entry: any): string {
    const ratio = entry.tempsParfait / entry.tempsClemence;
    return (ratio * 100).toFixed(0) + '%';
  }

  getResultat(entry: any): string {
    if (entry.tempsClemence < entry.tempsParfait) {
      return '🏆 Meilleure que parfaite';
    } else if (entry.tempsClemence <= entry.tempsMinimal) {
      return '🟢 OK';
    } else {
      return '🔴 Trop lent';
    }
  }
}
