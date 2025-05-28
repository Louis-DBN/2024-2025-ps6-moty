import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameCardComponent } from './game-card/game-card.component';
import { MotyHeaderComponent } from '../header/moty-header/moty-header.component';

@Component({
  selector: 'app-old-main-menu',
  standalone: true,
  imports: [CommonModule, GameCardComponent, MotyHeaderComponent],
  templateUrl: './old-main-menu.component.html',
  styleUrls: ['./old-main-menu.component.scss']
})
export class OldMainMenuComponent {
  games = [
    {
      title: 'Course',
      link: '/race-settings',
      imageUrl: 'assets/images/course.png',
    },
  ];
}
