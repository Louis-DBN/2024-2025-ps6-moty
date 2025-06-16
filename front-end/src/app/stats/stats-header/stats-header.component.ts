import { Component } from '@angular/core';

@Component({
  selector: 'app-stats-header',
  templateUrl: './stats-header.component.html',
  styleUrls: ['./stats-header.component.scss']
})
export class StatsHeaderComponent {
  clemence = {
    nom: 'Clémence',
    age: 10,
    classe: 'CM1',
    troubles: ['Dyslexie', 'Dysorthographie'],
    citation: 'Si c’est pas amusant, j’en veux pas !',
    reve: 'Je veux être pilote de course !',
    photoUrl: 'assets/images/clemence.png' 
  };
}
