// import { Component } from '@angular/core';

// @Component({
//   imports: [],
//   selector: 'app-auth-test',
//   styleUrl: './auth-test.css',
//   templateUrl: './auth-test.html',
// })
// export class AuthTest {}


// import { Component, inject } from '@angular/core';
// import { AsyncPipe, JsonPipe } from '@angular/common';
// import { HttpbinService } from '../services/httpbin'; // якщо файл називається httpbin.service.ts, змініть на '../services/httpbin.service'

// @Component({
//   selector: 'app-auth-test',
//   imports: [AsyncPipe, JsonPipe],
//   templateUrl: './auth-test.html',
//   styleUrl: './auth-test.css',
// })
// export class AuthTest {
//   private readonly httpbinService = inject(HttpbinService);
//   readonly response$ = this.httpbinService.getAnything();
// }

import { Component, inject } from '@angular/core';
import { AsyncPipe, JsonPipe } from '@angular/common';
import { HttpbinService } from '../services/httpbin'; // перевірте точну назву файлу

@Component({
  selector: 'app-auth-test',
  imports: [AsyncPipe, JsonPipe],
  templateUrl: './auth-test.html',
  styleUrl: './auth-test.css',
})
export class AuthTest {
  private readonly httpbinService = inject(HttpbinService);

  readonly responseWithoutToken$ = this.httpbinService.getAnythingWithoutToken();
  readonly responseWithToken$ = this.httpbinService.getAnything();
}