import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-stats-dictee-detail',
  templateUrl: './stats-dictee-detail.component.html',
  styleUrls: ['./stats-dictee-detail.component.css']
})
export class StatsDicteeDetailComponent implements OnInit {
  enfantId!: string;
  testId!: number;
  test: any = null;

  testsData: { [key: string]: any[] } = {
    clemence: [
      {
        id: 1,
        nom: 'Dictée 1',
        date: '10 mars',
        difficulte: 'Facile',
        tempsReel: 150,
        tempsParfait: 120,
        tempsMinimal: 180,
        erreurs: 2,
        motsDifficiles: ['parallèle', 'sympathique'],
        tempsParEtape: [25, 30, 40, 32],
        positionParEtape: [2, 1, 1, 1],
        erreursParEtape: [1, 2, 0, 1],
        motsParEtape: [20, 18, 22, 19]
      },
      {
        id: 2,
        nom: 'Dictée 2',
        date: '12 mars',
        difficulte: 'Moyen',
        tempsReel: 155,
        tempsParfait: 135,
        tempsMinimal: 175,
        erreurs: 3,
        motsDifficiles: ['accessoire', 'bureau', 'massif'],
        tempsParEtape: [26, 31, 43, 35],
        positionParEtape: [2, 2, 1, 1],
        erreursParEtape: [0, 1, 1, 1],
        motsParEtape: [21, 20, 23, 22]
      },
      {
        id: 3,
        nom: 'Dictée 3',
        date: '15 mars',
        difficulte: 'Difficile',
        tempsReel: 180,
        tempsParfait: 160,
        tempsMinimal: 190,
        erreurs: 5,
        motsDifficiles: ['extraordinaire', 'accélération', 'sécheresse', 'désolé', 'prospère'],
        tempsParEtape: [30, 35, 55, 60],
        positionParEtape: [2, 1, 2, 1],
        erreursParEtape: [2, 1, 1, 1],
        motsParEtape: [22, 20, 24, 23]
      },
      {
        id: 4,
        nom: 'Dictée 4',
        date: '20 mars',
        difficulte: 'Facile',
        tempsReel: 140,
        tempsParfait: 125,
        tempsMinimal: 165,
        erreurs: 1,
        motsDifficiles: ['communication'],
        tempsParEtape: [20, 30, 40, 50],
        positionParEtape: [1, 1, 1, 1],
        erreursParEtape: [0, 0, 0, 1],
        motsParEtape: [18, 19, 21, 20]
      }
    ],
    bastien: [
      {
        id: 1,
        nom: 'Dictée 1',
        date: '11 mars',
        difficulte: 'Facile',
        tempsReel: 160,
        tempsParfait: 130,
        tempsMinimal: 180,
        erreurs: 3,
        motsDifficiles: ['cartable', 'ordinateur'],
        tempsParEtape: [28, 35, 45, 30],
        positionParEtape: [3, 2, 2, 1],
        erreursParEtape: [1, 1, 0, 1],
        motsParEtape: [18, 20, 22, 19]
      },
      {
        id: 2,
        nom: 'Dictée 2',
        date: '13 mars',
        difficulte: 'Moyen',
        tempsReel: 180,
        tempsParfait: 150,
        tempsMinimal: 195,
        erreurs: 4,
        motsDifficiles: ['récréation', 'styliste'],
        tempsParEtape: [27, 36, 48, 32],
        positionParEtape: [3, 3, 2, 2],
        erreursParEtape: [1, 1, 1, 1],
        motsParEtape: [20, 21, 23, 22]
      },
      {
        id: 3,
        nom: 'Dictée 3',
        date: '16 mars',
        difficulte: 'Difficile',
        tempsReel: 190,
        tempsParfait: 160,
        tempsMinimal: 200,
        erreurs: 6,
        motsDifficiles: ['chevaux', 'extraordinaire', 'dévastait', 'incapable', 'ruisseau', 'massif'],
        tempsParEtape: [32, 38, 60, 60],
        positionParEtape: [3, 2, 2, 2],
        erreursParEtape: [2, 2, 1, 1],
        motsParEtape: [22, 23, 25, 24]
      },
      {
        id: 4,
        nom: 'Dictée 4',
        date: '21 mars',
        difficulte: 'Facile',
        tempsReel: 150,
        tempsParfait: 125,
        tempsMinimal: 170,
        erreurs: 2,
        motsDifficiles: ['travail', 'motivation'],
        tempsParEtape: [25, 35, 40, 50],
        positionParEtape: [2, 2, 1, 1],
        erreursParEtape: [0, 1, 1, 0],
        motsParEtape: [19, 21, 22, 20]
      }
    ]
  };

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.enfantId = this.route.snapshot.paramMap.get('id')!;
    this.testId = Number(this.route.snapshot.paramMap.get('testId'));
    if (this.enfantId && this.testsData[this.enfantId]) {
      this.test = this.testsData[this.enfantId].find(t => t.id === this.testId);
    }
  }
}
