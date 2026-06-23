// import { Component } from '@angular/core';
// import {
//   FormBuilder,
//   ReactiveFormsModule,
//   Validators
// } from '@angular/forms';

// @Component({
//   selector: 'app-user-management',
//   imports: [ReactiveFormsModule],
//   templateUrl: './user-management.html',
//   styleUrl: './user-management.scss'
// })
// export class UserManagement {

//   userForm;

//   constructor(private fb: FormBuilder) {

//     this.userForm = this.fb.group({

//       username: ['', Validators.required],

//       email: ['', Validators.required],

//       role: ['EMPLOYEE'],

//       status: ['ACTIVE']

//     });

//   }

//   saveUser() {

//     alert('User Saved Successfully');

//     console.log(this.userForm.value);

//   }

// }

import { Component } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-user-management',
  imports: [ReactiveFormsModule],
  templateUrl: './user-management.html',
  styleUrl: './user-management.scss'
})
export class UserManagement {

  userForm;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService
  ) {

    this.userForm = this.fb.group({

      username: ['', Validators.required],

      email: ['', Validators.required],

      password: ['', Validators.required],

      role: ['', Validators.required],

      status: ['', Validators.required]

    });

  }

  saveUser() {

    if (this.userForm.invalid) {

      this.userForm.markAllAsTouched();

      return;

    }

    this.authService
      this.authService
  .register({
    username:
      this.userForm.value.username ?? '',

    email:
      this.userForm.value.email ?? '',

    password:
      this.userForm.value.password ?? '',

    role:
      this.userForm.value.role ?? ''

  })
      .subscribe({

        next: () => {

          alert('User Saved Successfully');

          this.userForm.reset();

        },

        error: (err: any) => {

          console.error(err);

        }

      });

  }

}