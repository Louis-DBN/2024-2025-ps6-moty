import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile-logo',
  standalone: true,
  imports: [],
  templateUrl: './profile-logo.component.html',
  styleUrl: './profile-logo.component.scss'
})
export class ProfileLogoComponent {

  constructor(private router: Router) {}

  navigateProfile(): void {
    this.router.navigate(['/statistiques']);
  }
}
