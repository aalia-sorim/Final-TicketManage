// import { Component } from '@angular/core';
// import { RouterLink } from '@angular/router';
// import { Router } from '@angular/router';
// import {
//   FormBuilder,
//   ReactiveFormsModule,
//   Validators
// } from '@angular/forms';

// @Component({
//   selector: 'app-login',
//   imports: [RouterLink, ReactiveFormsModule],
//   templateUrl: './login.html',
//   styleUrl: './login.scss'
// })
// export class Login {

//   loginForm;

//   constructor(private fb: FormBuilder, private router: Router) {

//     this.loginForm = this.fb.group({
//       email: ['', [Validators.required, Validators.email]],
//       password: ['', Validators.required]
//     });

//   }

//   // onLogin() {

//   //   if (this.loginForm.invalid) {
//   //     this.loginForm.markAllAsTouched();
//   //     return;
//   //   }

//   //   console.log(this.loginForm.value);

//   // }

//   onLogin() {

//   if (this.loginForm.invalid) {
//     return;
//   }

//   const email = this.loginForm.value.email ?? '';

//   localStorage.setItem(
//     'access_token',
//     'dummy-token'
//   );

//   if (email.includes('admin')) {

//     localStorage.setItem('role', 'ADMIN');

//   } else if (email.includes('agent')) {

//     localStorage.setItem('role', 'AGENT');

//   } else {

//     localStorage.setItem('role', 'EMPLOYEE');

//   }
//   console.log('Role:', localStorage.getItem('role'));

//   localStorage.setItem(
//     'username',
//     email
//   );

//   this.router.navigate(['/dashboard']);

// }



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
  selector: 'app-login',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  loginForm;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {

    this.loginForm = this.fb.group({

      email: ['', [Validators.required, Validators.email]],

      password: ['', Validators.required],

      role: ['EMPLOYEE', Validators.required]

    });

  }

 onLogin() {

  if (this.loginForm.invalid) {

    this.loginForm.markAllAsTouched();

    return;

  }

  this.authService
      .login(this.loginForm.value as any)
      .subscribe({

        next: (response: any) => {

          localStorage.setItem(
            'token',
            response.token
          );

          localStorage.setItem(
            'role',
            response.role
          );

          localStorage.setItem(
            'username',
            response.username
          );

          console.log(
            'Role:',
            response.role
          );

          this.router.navigate([
            '/dashboard'
          ]);

        },

        error: () => {

          alert(
            'Invalid Credentials'
          );

        }

      });

}
}