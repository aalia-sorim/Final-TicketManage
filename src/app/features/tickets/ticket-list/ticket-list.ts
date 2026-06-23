// 

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TicketService } from '../../../core/services/ticket.service';
import { Ticket } from '../../../core/models/ticket.model';

@Component({
  selector: 'app-ticket-list',
  imports: [CommonModule],
  templateUrl: './ticket-list.html',
  styleUrl: './ticket-list.scss'
})
export class TicketList implements OnInit {

  tickets: Ticket[] = [];

  constructor(
    private ticketService: TicketService
  ) {}

  ngOnInit(): void {

    const role =
      localStorage.getItem('role');

    const username =
      localStorage.getItem('username') ?? '';

    if (role === 'ADMIN') {

      this.ticketService
        .getTickets()
        .subscribe(data => {
           console.log('Tickets API Response:', data);
          
          this.tickets = data;

        });

    }

    else if (role === 'AGENT') {
        console.log('Role:', role);

  console.log('Username:', username);

      this.ticketService
        .getAssignedTickets(username)
        .subscribe(data => {
            console.log('Assigned Tickets API Response:', data);
          this.tickets = data;

        });

    }

    else {

      this.ticketService
        .getMyTickets(username)
        .subscribe(data => {

          this.tickets = data;

        });

    }

  }

}