import { Component } from '@angular/core';
import { BurgerMenuComponent } from '../burger-menu/burger-menu.component';
import { HomeMenuComponent } from '../home-menu/home-menu.component';
import { ProfileLogoComponent } from '../profile-logo/profile-logo.component';
import {Router} from "@angular/router";
@Component({
  selector: 'app-moty-header',
  standalone: true,
  imports: [ BurgerMenuComponent, HomeMenuComponent, ProfileLogoComponent ],
  templateUrl: './moty-header.component.html',
  styleUrl: './moty-header.component.scss'
})
export class MotyHeaderComponent {

  constructor(private router: Router) {}

  navigate(path: string) {
    this.router.navigate(['/' + path]);
  }
}
