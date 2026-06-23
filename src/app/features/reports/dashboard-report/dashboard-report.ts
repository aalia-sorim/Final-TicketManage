import { Component, OnInit } from '@angular/core';
import { TicketService } from '../../../core/services/ticket.service';

@Component({
  selector: 'app-dashboard-report',
  imports: [],
  templateUrl: './dashboard-report.html',
  styleUrl: './dashboard-report.scss'
})
export class DashboardReport implements OnInit {

  totalTickets = 0;

  openTickets = 0;

  assignedTickets = 0;

  inProgressTickets = 0;

  resolvedTickets = 0;

  closedTickets = 0;

  constructor(
    private ticketService: TicketService
  ) {}

//   ngOnInit(): void {

//     const tickets =
//       this.ticketService.getTickets();

//     this.totalTickets =
//       tickets.length;

//     this.openTickets =
//       tickets.filter(
//         t => t.status === 'OPEN'
//       ).length;

//     this.assignedTickets =
//       tickets.filter(
//         t => t.status === 'ASSIGNED'
//       ).length;

//       this.inProgressTickets =
//   tickets.filter(
//     t => t.status === 'IN_PROGRESS'
//   ).length;

//     this.resolvedTickets =
//       tickets.filter(
//         t => t.status === 'RESOLVED'
//       ).length;

//     this.closedTickets =
//       tickets.filter(
//         t => t.status === 'CLOSED'
//       ).length;

//   }

// }

ngOnInit(): void {

  this.ticketService
      .getTickets()
      .subscribe({

        next: (tickets) => {

          this.totalTickets =
            tickets.length;

          this.openTickets =
            tickets.filter(
              t => t.status === 'OPEN'
            ).length;

          this.assignedTickets =
            tickets.filter(
              t => t.status === 'ASSIGNED'
            ).length;

          this.inProgressTickets =
            tickets.filter(
              t => t.status === 'IN_PROGRESS'
            ).length;

          this.resolvedTickets =
            tickets.filter(
              t => t.status === 'RESOLVED'
            ).length;

          this.closedTickets =
            tickets.filter(
              t => t.status === 'CLOSED'
            ).length;

        },

        error: (err) => {

          console.error(err);

        }

      });

}
}