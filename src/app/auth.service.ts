import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';
import { Router } from '@angular/router';

interface LoginResp { token: string; userId: number; name: string; email: string; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  token: string | null = localStorage.getItem('token');
  user: { id: number, name: string, email: string } | null =
    localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!) : null;

  constructor(private http: HttpClient, private router: Router) {}

  signup(data: {name: string; email: string; password: string}) {
    return this.http.post(environment.apiBaseUrl + '/api/auth/signup', data);
  }
  login(data: {email: string; password: string}) {
    return this.http.post<LoginResp>(environment.apiBaseUrl + '/api/auth/login', data);
  }

  setSession(resp: LoginResp) {
    this.token = resp.token;
    this.user = { id: resp.userId, name: resp.name, email: resp.email };
    localStorage.setItem('token', resp.token);
    localStorage.setItem('user', JSON.stringify(this.user));
  }
  logout() {
    this.token = null;
    this.user = null;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
  isLoggedIn() { return !!this.token; }
}
