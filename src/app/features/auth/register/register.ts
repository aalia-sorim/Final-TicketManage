// import { Component } from '@angular/core';
// import { RouterLink } from '@angular/router';
// import { Router } from '@angular/router';
// import { AuthService } from '../../../core/services/auth.service';
// import {
//   FormBuilder,
//   ReactiveFormsModule,
//   Validators
// } from '@angular/forms';

// @Component({
//   selector: 'app-register',
//   imports: [
//     RouterLink,
//     ReactiveFormsModule
//   ],
//   templateUrl: './register.html',
//   styleUrl: './register.scss'
// })
// export class Register {

//   registerForm;

//   constructor(private fb: FormBuilder, private router: Router,private authService: AuthService) {

//     this.registerForm = this.fb.group({
//       username: ['', Validators.required],
//       email: ['', [Validators.required, Validators.email]],
//       password: ['', Validators.required],
//       confirmPassword: ['', Validators.required],
//       role: ['EMPLOYEE', Validators.required]
//     });

//   }

//   onRegister() {
//     alert('Registering user...');
//     if (this.registerForm.invalid) {

//       this.registerForm.markAllAsTouched();

//       return;
//     }

//     console.log(this.registerForm.value);
//     this.router.navigate(['/login']); 

//   }

// }
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  imports: [
    RouterLink,
    ReactiveFormsModule
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register {

  registerForm;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {

    this.registerForm = this.fb.group({

      username: ['', Validators.required],

      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      password: ['', Validators.required],

      confirmPassword: ['', Validators.required],

      role: [
        'EMPLOYEE',
        Validators.required
      ]

    });

  }

//   
onRegister() {

  if (this.registerForm.invalid) {

    this.registerForm.markAllAsTouched();

    return;

  }

  if (
    this.registerForm.value.password !==
    this.registerForm.value.confirmPassword
  ) {

    alert('Passwords do not match');

    return;

  }

  this.authService
    .register({

      username:
        this.registerForm.value.username ?? '',

      email:
        this.registerForm.value.email ?? '',

      password:
        this.registerForm.value.password ?? '',

      role:
        this.registerForm.value.role ?? 'EMPLOYEE'

    } as any)

    .subscribe({

      next: (response) => {

        console.log(response);

        alert(
          'User Registered Successfully'
        );

        this.router.navigate([
          '/login'
        ]);

      },

      error: (err) => {

        console.error(err);

        console.log('STATUS:', err.status);

        console.log('ERROR:', err.error);

        alert('Registration Failed');

      }

    });

}
}