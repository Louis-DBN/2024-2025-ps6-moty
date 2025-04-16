import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-menu',
  standalone: true,
  templateUrl: './home-menu.component.html',
  styleUrls: ['./home-menu.component.scss']
})
export class HomeMenuComponent {

  constructor(private router: Router) {}

  navigateHome() {
    this.router.navigate(['/']);
  }
}

