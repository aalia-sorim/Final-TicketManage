import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {CommonModule} from '@angular/common';
@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, CommonModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
// export class Sidebar {

//   role = localStorage.getItem('role');
//   showReports = false;

//   toggleReports() {
//     this.showReports = !this.showReports;
//   }
export class Sidebar {

  get role(): string | null {

    return localStorage.getItem('role');

  }

  showReports = false;

  toggleReports() {

    this.showReports = !this.showReports;

  }

}

