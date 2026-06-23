// // import { Injectable } from '@angular/core';
// // import { Ticket } from '../models/ticket.model';

// // @Injectable({
// //   providedIn: 'root'
// // })
// // export class TicketService {

// //   private storageKey = 'tickets';

// //   getTickets(): Ticket[] {

// //     const data = localStorage.getItem(this.storageKey);

// //     return data ? JSON.parse(data) : [];

// //   }

// //   addTicket(ticket: Ticket): void {

// //     const tickets = this.getTickets();

// //     ticket.id = tickets.length + 1;

// //     ticket.status = 'OPEN';

// //     ticket.assignedTo = 'Not Assigned';

// //     tickets.push(ticket);

// //     localStorage.setItem(
// //       this.storageKey,
// //       JSON.stringify(tickets)
// //     );

// //   }

// //   assignTicket(ticketId: number, agentName: string): void {

// //   const tickets = this.getTickets();

// //   const ticket = tickets.find(
// //     t => t.id === ticketId
// //   );

// //   if (ticket) {

// //     ticket.assignedTo = agentName;

// //     ticket.status = 'IN_PROGRESS';

// //     localStorage.setItem(
// //       this.storageKey,
// //       JSON.stringify(tickets)
// //     );

// //   }

// // }

// // updateTicketStatus(
// //   ticketId: number,
// //   status: string,
// //   remarks: string
// // ): void {

// //   const tickets =
// //     this.getTickets();

// //   const ticket =
// //     tickets.find(
// //       t => t.id === ticketId
// //     );

// //   if(ticket){

// //     ticket.status = status;

// //     ticket.remarks = remarks;

// //     localStorage.setItem(
// //       this.storageKey,
// //       JSON.stringify(tickets)
// //     );

// //   }

// // }

// // getMyTickets(username: string): Ticket[] {

// //   return this.getTickets().filter(

// //     ticket => ticket.createdBy === username

// //   );

// // }

// // getAssignedTickets(agent: string): Ticket[] {

// //   return this.getTickets().filter(

// //     ticket => ticket.assignedTo === agent

// //   );

// // }


// // }

// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';
// import { Ticket } from '../models/ticket.model';

// @Injectable({
//   providedIn: 'root'
// })
// export class TicketService {

//   private apiUrl =
//     'http://localhost:8080/tickets';

//   constructor(
//     private http: HttpClient
//   ) {}

//   getTickets(): Observable<Ticket[]> {

//     return this.http.get<Ticket[]>(
//       this.apiUrl
//     );

//   }

//   createTicket(
//     ticket: any
//   ): Observable<any> {

//     return this.http.post(
//       this.apiUrl,
//       ticket
//     );

//   }

//   updateTicket(
//     id: number,
//     data: any
//   ): Observable<any> {

//     return this.http.put(
//       `${this.apiUrl}/${id}`,
//       data
//     );

//   }

// }

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Ticket } from '../models/ticket.model';

@Injectable({
  providedIn: 'root'
})
export class TicketService {

  private apiUrl = 'http://localhost:8080/tickets';

  constructor(
    private http: HttpClient
  ) {}

  getTickets(): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(this.apiUrl);
  }

  getMyTickets(
    username: string
  ): Observable<Ticket[]> {

    return this.http.get<Ticket[]>(
      `${this.apiUrl}/user/${username}`
    );

  }

  getAssignedTickets(
    username: string
  ): Observable<Ticket[]> {

    return this.http.get<Ticket[]>(
      `${this.apiUrl}/agent/${username}`
    );

  }

  // createTicket(
  //   ticket: any
  // ): Observable<any> {

  //   return this.http.post(
  //     this.apiUrl,
  //     ticket
  //   );

  // }

  createTicket(
  ticket: any
): Observable<any> {

  return this.http.post(
    this.apiUrl,
    ticket,
    {
      responseType: 'text'
    }
  );

}

  updateTicket(
    id: number,
    data: any
  ): Observable<any> {

    return this.http.put(
      `${this.apiUrl}/${id}`,
      data
    );

  }
assignTicket(
  ticketId: number,
  agent: string
): Observable<any> {

  return this.http.put(

    `${this.apiUrl}/${ticketId}/assign/${agent}`,

    {}

  );

}
}