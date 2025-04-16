import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameCardComponent } from './game-card/game-card.component';
import { MotyHeaderComponent } from '../header/moty-header/moty-header.component';

@Component({
  selector: 'app-main-menu',
  standalone: true,
  imports: [CommonModule, GameCardComponent, MotyHeaderComponent],
  templateUrl: './main-menu.component.html',
  styleUrls: ['./main-menu.component.scss']
})
export class MainMenuComponent {
  games = [
    { 
      title: 'Course', 
      link: '/race-settings',
      color: '#3498db' 
    },
    { 
      title: 'Chasses aux trésors', 
      link: '/chasses-aux-tresors',
      color: '#e74c3c' 
    },
    { 
      title: 'Pendu', 
      link: '/pendu',
      color: '#2ecc71'
    }
  ];
}