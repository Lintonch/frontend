import { Component } from '@angular/core';
import { AuthService } from './auth.service';

@Component({
  selector: 'navbar',
  template: `
    <nav>
      <a routerLink="/login">Login</a>
      <a routerLink="/signup">Sign Up</a>
      <a *ngIf="auth.isLoggedIn()" routerLink="/products">Products</a>
      <a *ngIf="auth.isLoggedIn()" routerLink="/cart">Cart</a>
      <a *ngIf="auth.isLoggedIn()" routerLink="/contact">Contact Us</a>
      <span style="margin-left:auto" *ngIf="auth.isLoggedIn()">Hi, {{auth.user?.name}} <button (click)="auth.logout()">Logout</button></span>
    </nav>
  `
})
export class NavbarComponent {
  constructor(public auth: AuthService){}
}
