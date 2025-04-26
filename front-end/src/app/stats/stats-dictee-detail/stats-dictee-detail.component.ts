import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-stats-dictee-detail',
  templateUrl: './stats-dictee-detail.component.html',
  styleUrls: ['./stats-dictee-detail.component.css']
})
export class StatsDicteeDetailComponent implements OnInit {
  dicteeId!: number;
  dictee: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.dicteeId = Number(this.route.snapshot.paramMap.get('id'));

    const toutesDictees = [
      {
        id: 1,
        nom: 'Dictée 1',
        date: '10 mars',
        difficulte: 'Difficile',
        tempsTotal: '2 min 47 s',
        tempsParEtape: [25, 30, 40, 32],
        erreursParEtape: [1, 2, 0, 1],
        positionParEtape: [2, 1, 1, 1],
        positionFinale: 1,
        motsDifficiles: ['extraordinaire', 'sympathique']
      }
    ];

    this.dictee = toutesDictees.find(d => d.id === this.dicteeId);
  }
}
