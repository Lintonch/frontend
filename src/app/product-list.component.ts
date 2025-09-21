import { Component, OnInit } from '@angular/core';
import { ProductService } from './product.service';
import { CartService } from './cart.service';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-products',
  template: `
  <h2>Products</h2>
  <div class="grid">
    <div class="card" *ngFor="let p of products">
      <img *ngIf="p.imageUrl" [src]="p.imageUrl" alt="{{p.name}}" style="width:100%;height:150px;object-fit:cover;border-radius:8px 8px 0 0;">
      <h3>{{p.name}}</h3>
      <p>{{p.description}}</p>
      <strong>₹ {{p.price | number:'1.0-0'}}</strong>
      <div style="display:flex; gap:8px; align-items:center;">
        <input type="number" [(ngModel)]="p.qty" min="1" [ngModelOptions]="{standalone:true}" value="1">
        <button (click)="addToCart(p)">Add to Cart</button>
      </div>
    </div>
  </div>
  `
})
export class ProductListComponent implements OnInit {
  products: any[] = [];
  constructor(private productService: ProductService, private cart: CartService, private router: Router, private auth: AuthService) {}
  ngOnInit() {
    if (!this.auth.isLoggedIn()) { this.router.navigate(['/login']); return; }
    this.productService.list().subscribe(p => this.products = (p as any[]).map(x => ({...x, qty: 1})));
  }
  addToCart(p: any) {
    this.cart.add(p.id, p.qty || 1).subscribe(() => alert('Added to cart'));
  }
}
