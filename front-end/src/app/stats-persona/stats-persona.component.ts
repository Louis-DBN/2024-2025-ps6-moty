import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-stats-persona',
  templateUrl: './stats-persona.component.html',
  styleUrls: ['./stats-persona.component.css']
})
export class StatsPersonaComponent implements OnInit {
  enfantId!: string;
  enfant: any = null;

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
        { id: 1, nom: 'Dictée 1', date: '10 mars' },
        { id: 2, nom: 'Dictée 2', date: '12 mars' },
        { id: 3, nom: 'Dictée 3', date: '15 mars' },
        { id: 4, nom: 'Dictée 4', date: '20 mars' }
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
        { id: 1, nom: 'Dictée 1', date: '11 mars' },
        { id: 2, nom: 'Dictée 2', date: '13 mars' },
        { id: 3, nom: 'Dictée 3', date: '16 mars' },
        { id: 4, nom: 'Dictée 4', date: '21 mars' }
      ]
    }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.enfantId = this.route.snapshot.paramMap.get('id')!;
    this.enfant = this.enfants.find(e => e.id === this.enfantId);
  }
}
