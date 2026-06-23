// import { Component, OnInit } from '@angular/core';
// import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
// import { TicketService } from '../../../core/services/ticket.service';
// import { UserService } from '../../../core/services/user.service';

// @Component({
//   selector: 'app-assign-ticket',
//   imports: [ReactiveFormsModule],
//   templateUrl: './assign-ticket.html',
//   styleUrl: './assign-ticket.scss'
// })
// export class AssignTicket implements OnInit {

//   assignForm;

//   tickets: any[] = [];

//   agents:string[] = [];

//   constructor(
//     private fb: FormBuilder,
//     private ticketService: TicketService,private userService: UserService
//   ) {

//     this.assignForm = this.fb.group({

//       ticketId: ['', Validators.required],

//       agent: ['', Validators.required]

//     });

//   }

//   // ngOnInit(): void {

//   //   this.tickets = this.ticketService.getTickets();

//   // }
// //   ngOnInit(): void {

// //   this.ticketService
// //       .getTickets()
// //       .subscribe({
// // 
// //         next: (data) => {

// //           this.tickets = data;

// //         },

// //         error: (err) => {

// //           console.error(err);

// //         }

// //       });

// // }

// //   assignTicket() {

// //     if (this.assignForm.invalid) {

// //       this.assignForm.markAllAsTouched();

// //       return;
// //     }

// //     // this.ticketService.assignTicket(

// //     //   Number(this.assignForm.value.ticketId),

// //     //   this.assignForm.value.agent ?? ''

// //     // );
// //     console.log(
// //   'Assign Request',
// //   this.assignForm.value
// // );

// //     alert('Ticket Assigned Successfully');

// //     console.log(this.assignForm.value);

// //   }

// // }

// ngOnInit(): void {

//   this.ticketService
//     .getTickets()
//     .subscribe({

//       next: (data) => {

//         this.tickets = data;

//       },

//       error: (err) => {

//         console.error(err);

//       }

//     });

//   this.userService
//     .getUsers()
//     .subscribe({

//       next: (data) => {

//         this.agents = data
//           .filter(
//             (user: any) =>
//               user.role === 'AGENT'
//           )
//           .map(
//             (user: any) =>
//               user.email
//           );

//         console.log(
//           'Agents:',
//           this.agents
//         );

//       },

//       error: (err) => {

//         console.error(err);

//       }

//     });

// }
// }


import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { TicketService } from '../../../core/services/ticket.service';
import { UserService } from '../../../core/services/user.service';

@Component({
  selector: 'app-assign-ticket',
  imports: [ReactiveFormsModule],
  templateUrl: './assign-ticket.html',
  styleUrl: './assign-ticket.scss'
})
export class AssignTicket implements OnInit {

  assignForm;

  tickets: any[] = [];

  agents: string[] = [];

  constructor(
    private fb: FormBuilder,
    private ticketService: TicketService,
    private userService: UserService
  ) {

    this.assignForm = this.fb.group({

      ticketId: ['', Validators.required],

      agent: ['', Validators.required]

    });

  }

  ngOnInit(): void {

    this.ticketService
      .getTickets()
      .subscribe({

        next: (data) => {

          this.tickets = data;

          console.log(
            'Tickets:',
            data
          );

        },

        error: (err) => {

          console.error(err);

        }

      });

    this.userService
      .getUsers()
      .subscribe({

        next: (data) => {

          this.agents = data
            .filter(
              (user: any) =>
                user.role === 'AGENT'
            )
            .map(
              (user: any) =>
                user.username//email
            );

          console.log(
            'Agents:',
            this.agents
          );

        },

        error: (err) => {

          console.error(err);

        }

      });

  }

  // assignTicket() {

  //   if (this.assignForm.invalid) {

  //     this.assignForm.markAllAsTouched();

  //     return;

  //   }

  //   console.log(
  //     'Assign Request',
  //     this.assignForm.value
  //   );

  //   alert(
  //     'Ticket Assigned Successfully'
  //   );

  // }
assignTicket() {

  if (this.assignForm.invalid) {

    this.assignForm.markAllAsTouched();

    return;

  }

  this.ticketService
    .assignTicket(

      Number(
        this.assignForm.value.ticketId
      ),

      this.assignForm.value.agent ?? ''

    )
    .subscribe({

      next: (response: any) => {

        console.log(response);

        alert(
          'Ticket Assigned Successfully'
        );

      },

      error: (err: any) => {

        console.error(err);

      }

    });

}
}