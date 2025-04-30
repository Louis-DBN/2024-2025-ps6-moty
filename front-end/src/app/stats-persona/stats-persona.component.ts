import { Component, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-stats-persona',
  templateUrl: './stats-persona.component.html',
  styleUrls: ['./stats-persona.component.css']
})
export class StatsPersonaComponent implements OnInit, AfterViewInit {
  enfantId!: string;
  enfant: any = null;

  totalTemps: number = 0;
  totalErreurs: number = 0;
  moyenneErreurs: number = 0;
  motsFrequents: { mot: string, count: number }[] = [];

  @ViewChild('erreurCanvas') erreurCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('tempsCanvas') tempsCanvas!: ElementRef<HTMLCanvasElement>;
  erreurChart: any;
  tempsChart: any;

  enfants = [
    {
      id: 'clemence',
      nom: 'Clémence',
      age: 10,
      classe: 'CM1',
      troubles: 'Dyslexie, Dysorthographie',
      citation: "Si c’est pas amusant, j’en veux pas !",
      but: "Devenir pilote de course",
      photo: 'assets/images/clemence.png',
      tests: [
        { id: 1, nom: 'Dictée 1', date: '10 mars', tempsReel: 150, tempsParfait: 130, erreurs: 2, motsDifficiles: ['parallèle', 'sympathique'] },
        { id: 2, nom: 'Dictée 2', date: '12 mars', tempsReel: 155, tempsParfait: 135, erreurs: 3, motsDifficiles: ['bureau', 'accessoire'] },
        { id: 3, nom: 'Dictée 3', date: '15 mars', tempsReel: 180, tempsParfait: 160, erreurs: 5, motsDifficiles: ['extraordinaire', 'accélération'] },
        { id: 4, nom: 'Dictée 4', date: '20 mars', tempsReel: 140, tempsParfait: 125, erreurs: 1, motsDifficiles: ['communication'] }
      ]
    },
    {
      id: 'bastien',
      nom: 'Bastien',
      age: 6,
      classe: 'CP',
      troubles: 'TSA',
      citation: "J’aime jouer, mais c’est mieux quand on m’explique bien !",
      but: "Communiquer comme il veut",
      photo: 'assets/images/bastien.png',
      tests: [
        { id: 1, nom: 'Dictée 1', date: '11 mars', tempsReel: 160, tempsParfait: 130, erreurs: 3, motsDifficiles: ['cartable', 'ordinateur'] },
        { id: 2, nom: 'Dictée 2', date: '13 mars', tempsReel: 170, tempsParfait: 140, erreurs: 4, motsDifficiles: ['récréation', 'styliste'] },
        { id: 3, nom: 'Dictée 3', date: '16 mars', tempsReel: 190, tempsParfait: 160, erreurs: 6, motsDifficiles: ['chevaux', 'extraordinaire'] },
        { id: 4, nom: 'Dictée 4', date: '21 mars', tempsReel: 150, tempsParfait: 125, erreurs: 2, motsDifficiles: ['travail', 'motivation'] }
      ]
    }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.enfantId = this.route.snapshot.paramMap.get('id')!;
    this.enfant = this.enfants.find(e => e.id === this.enfantId);

    if (this.enfant && this.enfant.tests) {
      const motsCounter: Record<string, number> = {};
      let totalErreursLocal = 0;
      let totalTempsLocal = 0;

      for (const test of this.enfant.tests) {
        totalTempsLocal += test.tempsReel;
        totalErreursLocal += test.erreurs;

        for (const mot of test.motsDifficiles) {
          motsCounter[mot] = (motsCounter[mot] || 0) + 1;
        }
      }

      this.totalTemps = Math.round(totalTempsLocal / 60);
      this.totalErreurs = totalErreursLocal;
      this.moyenneErreurs = parseFloat((totalErreursLocal / this.enfant.tests.length).toFixed(2));

      this.motsFrequents = Object.entries(motsCounter)
        .map(([mot, count]) => ({ mot, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);
    }
  }

  ngAfterViewInit(): void {
    if (this.enfant && this.enfant.tests) {
      this.creerGraphiqueErreurs();
      this.creerGraphiqueTemps();
    }
  }

  creerGraphiqueErreurs() {
    const ctx = this.erreurCanvas.nativeElement.getContext('2d');
    this.erreurChart = new Chart(ctx!, {
      type: 'line',
      data: {
        labels: this.enfant.tests.map((t: any) => t.nom),
        datasets: [{
          label: `Erreurs - ${this.enfant.nom}`,
          data: this.enfant.tests.map((t: any) => t.erreurs),
          borderColor: '#f87171',
          backgroundColor: 'rgba(248,113,113,0.2)',
          fill: true,
          tension: 0.4
        }]
      }
    });
  }

  creerGraphiqueTemps() {
    const ctx = this.tempsCanvas.nativeElement.getContext('2d');
    this.tempsChart = new Chart(ctx!, {
      type: 'line',
      data: {
        labels: this.enfant.tests.map((t: any) => t.nom),
        datasets: [
          {
            label: 'Temps réel (s)',
            data: this.enfant.tests.map((t: any) => t.tempsReel),
            borderColor: '#60a5fa',
            backgroundColor: 'rgba(96,165,250,0.2)',
            fill: true,
            tension: 0.4
          },
          {
            label: 'Temps parfait (s)',
            data: this.enfant.tests.map((t: any) => t.tempsParfait || 0),
            borderColor: '#10b981',
            backgroundColor: 'rgba(16,185,129,0.2)',
            fill: true,
            tension: 0.4
          }
        ]
      }
    });
  }
}
