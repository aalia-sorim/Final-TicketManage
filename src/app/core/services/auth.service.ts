// // // import { Injectable } from '@angular/core';
// // // import { Observable, of } from 'rxjs';
// // // import { LoginRequest } from '../models/login-request.model';
// // // import { RegisterRequest } from '../models/register-request.model';

// // // @Injectable({
// // //   providedIn: 'root'
// // // })
// // // export class AuthService {

// // //   login(request: LoginRequest): Observable<any> {

// // //     console.log('LOGIN', request);

// // //     return of({
// // //       token: 'dummy-token',
// // //       role: 'EMPLOYEE'
// // //     });

// // //   }

// // //   register(request: RegisterRequest): Observable<any> {

// // //     console.log('REGISTER', request);

// // //     return of({
// // //       success: true
// // //     });

// // //   }

// // //   logout() {

// // //     localStorage.clear();

// // //   }

// // // }

// // import { Injectable } from '@angular/core';
// // import { HttpClient } from '@angular/common/http';
// // import { Observable } from 'rxjs';

// // import { LoginRequest } from '../models/login-request.model';
// // import { RegisterRequest } from '../models/register-request.model';

// // @Injectable({
// //   providedIn: 'root'
// // })
// // export class AuthService {

// //   private apiUrl = 'http://localhost:8080/auth';

// //   constructor(
// //     private http: HttpClient
// //   ) {}

// //   login(
// //     request: LoginRequest
// //   ): Observable<any> {

// //     return this.http.post(
// //       `${this.apiUrl}/login`,
// //       request
// //     );

// //   }

// //   register(
// //     request: RegisterRequest
// //   ): Observable<any> {

// //     return this.http.post(
// //       `${this.apiUrl}/register`,
// //       request
// //     );

// //   }

// //   logout() {

// //     localStorage.removeItem('token');
// //     localStorage.removeItem('role');
// //     localStorage.removeItem('username');

// //   }

// // }

// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// import { LoginRequest } from '../models/login-request.model';
// import { RegisterRequest } from '../models/register-request.model';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {

//   private apiUrl = 'http://localhost:8080/auth';

//   constructor(
//     private http: HttpClient
//   ) {}

//   login(
//     request: LoginRequest
//   ): Observable<any> {

//     return this.http.post(
//       `${this.apiUrl}/login`,
//       request
//     );

//   }

//   register(
//     request: RegisterRequest
//   ): Observable<any> {

//     return this.http.post(
//       `${this.apiUrl}/register`,
//       request
//     );

//   }

//   logout() {

//     localStorage.removeItem('token');
//     localStorage.removeItem('role');
//     localStorage.removeItem('username');

//   }

// }

import { Component } from '@angular/core';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { LoginRequest } from '../models/login-request.model';
import { RegisterRequest } from '../models/register-request.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8080/auth';

  constructor(
    private http: HttpClient
  ) {}

  login(
    request: LoginRequest
  ): Observable<any> {

    return this.http.post(
      `${this.apiUrl}/login`,
      request
    );

  }

  register(
    request: RegisterRequest
  ): Observable<any> {

    return this.http.post(
      `${this.apiUrl}/register`,
      request
    );

  }

  logout() {

    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('username');

  }

}