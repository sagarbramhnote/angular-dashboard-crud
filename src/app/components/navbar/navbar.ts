import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {

  constructor(private router: Router) {}

  get isLoggedIn(): boolean {
    return !!localStorage.getItem("token");
  }

  login() {
    this.router.navigate(['/login']);
  }
  logout() {
    localStorage.removeItem("token");
    this.router.navigate(['/login']);
  }

}
