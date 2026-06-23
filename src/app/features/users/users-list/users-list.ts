// 
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../../core/services/user.service';

@Component({
  selector: 'app-users-list',
  imports: [CommonModule],
  templateUrl: './users-list.html',
  styleUrl: './users-list.scss'
})
export class UsersList implements OnInit {

  users: any[] = [];

  constructor(
    private userService: UserService
  ) {}

  ngOnInit(): void {

    this.userService
      .getUsers()
      .subscribe(data => {

        this.users = data;

      });

  }

}