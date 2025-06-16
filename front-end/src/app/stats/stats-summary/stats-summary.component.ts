import { Component } from '@angular/core';

@Component({
  selector: 'app-stats-summary',
  templateUrl: './stats-summary.component.html',
  styleUrls: ['./stats-summary.component.scss']
})
export class StatsSummaryComponent {
  stats = {
    tempsTotalMoyen: '2 min 45 sec',
    tempsEtapeMoyen: '27 sec',
    erreursTotales: 18,
    erreursParEtape: [5, 4, 6, 3]
  };
}
