import { Component, OnInit } from '@angular/core';
import { CartService } from './cart.service';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-cart',
  template: `
  <h2>My Cart</h2>
  <div *ngIf="items.length === 0">Your cart is empty.</div>
  <div class="card" *ngFor="let item of items">
    <div><strong>{{item.productName}}</strong></div>
    <div>Qty: {{item.quantity}}</div>
    <div>Price: ₹ {{item.price | number:'1.0-0'}}</div>
    <button (click)="remove(item.id)">Remove</button>
  </div>
  `
})
export class CartComponent implements OnInit {
  items: any[] = [];
  constructor(private cart: CartService, private router: Router, private auth: AuthService) {}
  ngOnInit() {
    if (!this.auth.isLoggedIn()) { this.router.navigate(['/login']); return; }
    this.refresh();
  }
  refresh() { this.cart.list().subscribe(items => this.items = items as any[]); }
  remove(id: number) { this.cart.remove(id).subscribe(() => this.refresh()); }
}
