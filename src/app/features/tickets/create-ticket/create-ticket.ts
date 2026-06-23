import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TicketService } from '../../../core/services/ticket.service';

@Component({
  selector: 'app-create-ticket',
  imports: [ReactiveFormsModule],
  templateUrl: './create-ticket.html',
  styleUrl: './create-ticket.scss'
})
export class CreateTicket {

  ticketForm;

  constructor(private fb: FormBuilder, private ticketService: TicketService, private router: Router) {

    this.ticketForm = this.fb.group({

      title: ['', Validators.required],

      description: ['', Validators.required],

      category: ['', Validators.required]

    });

  }

  // onSubmit() {

  //   if (this.ticketForm.invalid) {

  //     this.ticketForm.markAllAsTouched();

  //     return;
  //   }

  //   console.log(this.ticketForm.value);

  //   alert('Ticket Created Successfully');

  //   this.ticketForm.reset();

  // }
onSubmit() {

  if (this.ticketForm.invalid) {

    this.ticketForm.markAllAsTouched();

    return;
  }

// this.ticketService.addTicket({

//   title: this.ticketForm.value.title ?? '',

//   description:
//     this.ticketForm.value.description ?? '',

//   category:
//     this.ticketForm.value.category ?? '',

//   priority: 'MEDIUM',

//   status: 'OPEN',

//   createdBy:
//     localStorage.getItem('username') ?? '',

//   assignedTo: 'Not Assigned'

// });
this.ticketService.createTicket({

  title: this.ticketForm.value.title ?? '',

  description:
    this.ticketForm.value.description ?? '',

  category:
    this.ticketForm.value.category ?? '',

  // priority: 'MEDIUM',
  

  status: 'OPEN',

  createdBy:
    localStorage.getItem('username') ?? '',

  assignedTo: 'Not Assigned'

})
// .subscribe({

//   next: () => {

//     alert('Ticket Created');

//     this.router.navigate(['/tickets']);

//   },

//   error: (err) => {

//     console.error(err);

//   }

// });

//   alert('Ticket Created');

//   this.router.navigate(['/tickets']);

// }
// }

.subscribe({
  next: () => {
    alert('Ticket Created');
    this.router.navigate(['/tickets']);
  },
  error: (err) => {
    console.error(err);
  }
});
}
}