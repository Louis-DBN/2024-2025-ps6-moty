import { Component } from '@angular/core';
import { BurgerMenuComponent } from '../burger-menu/burger-menu.component';

@Component({
  selector: 'app-moty-header',
  standalone: true,
  imports: [ BurgerMenuComponent ],
  templateUrl: './moty-header.component.html',
  styleUrl: './moty-header.component.scss'
})
export class MotyHeaderComponent { }