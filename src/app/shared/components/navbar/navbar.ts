import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {

  constructor(private router: Router) {}

  // logout() {

  //   localStorage.clear();

  //   this.router.navigate(['/login']);

  // }
  logout() {

  localStorage.removeItem('access_token');
  localStorage.removeItem('role');
  localStorage.removeItem('username');

  this.router.navigate(['/login']);

}

}
