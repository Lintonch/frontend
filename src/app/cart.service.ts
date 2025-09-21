import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';

@Injectable({ providedIn: 'root' })
export class CartService {
  constructor(private http: HttpClient) {}
  add(productId: number, quantity: number) {
    return this.http.post(environment.apiBaseUrl + '/api/cart/items', { productId, quantity });
  }
  list() {
    return this.http.get<any[]>(environment.apiBaseUrl + '/api/cart');
  }
  remove(id: number) {
    return this.http.delete(environment.apiBaseUrl + '/api/cart/items/' + id);
  }
}
