import { Component } from '@angular/core';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  template: `
  <h2>Login</h2>
  <form (ngSubmit)="onSubmit()">
    <input [(ngModel)]="email" name="email" placeholder="Email" required type="email" />
    <input [(ngModel)]="password" name="password" placeholder="Password" required type="password" />
    <button type="submit">Login</button>
    <p><a routerLink="/signup">Create an account</a></p>
    <p *ngIf="error" style="color:red">{{error}}</p>
  </form>
  `
})
export class LoginComponent {
  email = '';
  password = '';
  error: string | null = null;
  constructor(private auth: AuthService, private router: Router) {}
  onSubmit() {
    this.error = null;
    this.auth.login({email: this.email, password: this.password}).subscribe({
      next: (resp) => { this.auth.setSession(resp); this.router.navigate(['/products']); },
      error: (err) => { this.error = err?.error?.error || 'Login failed'; }
    });
  }
}
