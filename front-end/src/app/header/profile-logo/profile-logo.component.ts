import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile-logo',
  standalone: true,
  templateUrl: './profile-logo.component.html',
  styleUrls: ['./profile-logo.component.css']
})
export class ProfileLogoComponent {

  constructor(private router: Router) {}

  navigateProfile(): void {
    this.router.navigate(['/statistiques']);
  }
}
