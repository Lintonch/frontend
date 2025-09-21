import { Component } from '@angular/core';
import { ContactService } from './contact.service';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-contact',
  template: `
  <h2>Contact Us</h2>
  <form (ngSubmit)="submit()">
    <input [(ngModel)]="subject" name="subject" placeholder="Subject" required />
    <textarea [(ngModel)]="message" name="message" placeholder="Message" rows="6" required></textarea>
    <button type="submit">Send</button>
    <p *ngIf="msg" style="color:green">{{msg}}</p>
  </form>
  `
})
export class ContactComponent {
  subject=''; message=''; msg: string | null = null;
  constructor(private contact: ContactService, private router: Router, private auth: AuthService) {
    if (!this.auth.isLoggedIn()) { this.router.navigate(['/login']); }
  }
  submit() {
    this.contact.send(this.subject, this.message).subscribe(() => {
      this.msg = 'Message sent!';
      this.subject=''; this.message='';
    });
  }
}
