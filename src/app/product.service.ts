import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProductService {
  constructor(private http: HttpClient) {}
  list() { return this.http.get<any[]>(environment.apiBaseUrl + '/api/products'); }

  create(data: { name: string; description?: string; price: number; image?: File|null }) {
    const fd = new FormData();
    fd.append('name', data.name);
    if (data.description) fd.append('description', data.description);
    fd.append('price', String(data.price));
    if (data.image) fd.append('image', data.image);
    return this.http.post<any>(environment.apiBaseUrl + '/api/products', fd);
  }
}



