import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  
  loginData = {
    email: '',
    password: ''
  };

  errorMessage = '';

  constructor(private authService: Auth, private router: Router) {}

  login() {
    this.authService.login(this.loginData).subscribe({
      
      next: (res: any) => {
        console.log("rdrtf......",res.token);

        localStorage.setItem("token", res.token);
        this.router.navigate(['/dashboard']);
      },
      error: () => {
        this.errorMessage = "Invalid credentials";
      }
    });
  }
}
