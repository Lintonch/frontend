import { Component } from '@angular/core';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  template: `
  <h2>Sign Up</h2>
  <form (ngSubmit)="onSubmit()">
    <input [(ngModel)]="name" name="name" placeholder="Name" required />
    <input [(ngModel)]="email" name="email" placeholder="Email" required type="email" />
    <input [(ngModel)]="password" name="password" placeholder="Password" required type="password" />
    <button type="submit">Create Account</button>
    <p *ngIf="msg" style="color:green">{{msg}}</p>
    <p *ngIf="error" style="color:red">{{error}}</p>
  </form>
  `
})
export class SignupComponent {
  name=''; email=''; password='';
  msg: string | null = null; error: string | null = null;
  constructor(private auth: AuthService, private router: Router) {}
  onSubmit() {
    this.msg = this.error = null;
    this.auth.signup({name:this.name, email:this.email, password:this.password}).subscribe({
      next: () => { this.msg = 'Account created! Please login.'; },
      error: (err) => { this.error = err?.error?.error || 'Sign up failed'; }
    });
  }
}
