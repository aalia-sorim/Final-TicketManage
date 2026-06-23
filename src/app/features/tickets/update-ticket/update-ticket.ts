import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TicketService } from '../../../core/services/ticket.service';



@Component({
  selector: 'app-update-ticket',
  imports: [ReactiveFormsModule],
  templateUrl: './update-ticket.html',
  styleUrl: './update-ticket.scss'
})
// export class UpdateTicket implements OnInit {

//   updateForm;

//   tickets: any[] = [];

//   constructor(
//     private fb: FormBuilder,
//     private ticketService: TicketService
//   ) {

//     this.updateForm = this.fb.group({

//       ticketId: ['', Validators.required],

//       status: ['', Validators.required],

//       remarks:['']

//     });

//   }

// //   ngOnInit(): void {

// //     this.tickets =
// //       this.ticketService.getTickets();

// //   }

// //   updateStatus() {

// //     if (this.updateForm.invalid) {

// //       return;
// //     }

// //     this.ticketService.updateTicketStatus(

// //   Number(this.updateForm.value.ticketId),

// //   this.updateForm.value.status ?? '',

// //   this.updateForm.value.remarks ?? ''

// // );

// //     alert('Ticket Updated');

// //   }

// // }

// ngOnInit(): void {

//   this.ticketService
//       .getTickets()
//       .subscribe({

//         next: (data) => {

//           this.tickets = data;

//         },

//         error: (err) => {

//           console.error(err);

//         }

//       });
//  alert('Ticket Updated');
// }
// }

export class UpdateTicket implements OnInit {

  updateForm;

  tickets: any[] = [];

  constructor(
    private fb: FormBuilder,
    private ticketService: TicketService
  ) {

    this.updateForm = this.fb.group({

      ticketId: ['', Validators.required],

      status: ['', Validators.required],

      remarks: ['']

    });

  }

  ngOnInit(): void {

    this.ticketService
      .getTickets()
      .subscribe({

        next: (data) => {

          this.tickets = data;

        },

        error: (err) => {

          console.error(err);

        }

      });

  }

  updateStatus() {

    if (this.updateForm.invalid) {

      return;

    }

    this.ticketService.updateTicket(

      Number(this.updateForm.value.ticketId),

      {

        status:
          this.updateForm.value.status ?? '',

        remarks:
          this.updateForm.value.remarks ?? ''

      }

    )
    .subscribe({

      next: () => {

        alert('Ticket Updated');

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

}
