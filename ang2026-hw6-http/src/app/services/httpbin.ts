// import { Service } from '@angular/core';

// @Service()
// export class Httpbin {}

// import { inject, Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// export interface HttpbinResponse {
//   headers: Record<string, string>;
//   url: string;
//   method: string;
// }

// @Injectable({
//   providedIn: 'root',
// })
// export class HttpbinService {
//   private readonly http = inject(HttpClient);
//   private readonly apiUrl = 'https://httpbin.org/anything';

//   getAnything(): Observable<HttpbinResponse> {
//     return this.http.get<HttpbinResponse>(this.apiUrl);
//   }
// }


import { inject, Injectable } from '@angular/core';
import { HttpBackend, HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface HttpbinResponse {
  headers: Record<string, string>;
  url: string;
  method: string;
}

@Injectable({
  providedIn: 'root',
})
export class HttpbinService {
  private readonly http = inject(HttpClient); // 1. Йде ЧЕРЕЗ інтерцептор (З токеном)
  private readonly rawHttp = new HttpClient(inject(HttpBackend)); // 2. В ОБХІД інтерцептора (БЕЗ токена)

  private readonly apiUrl = 'https://httpbin.org/anything';

  getAnything(): Observable<HttpbinResponse> {
    return this.http.get<HttpbinResponse>(this.apiUrl);
  }

  getAnythingWithoutToken(): Observable<HttpbinResponse> {
    return this.rawHttp.get<HttpbinResponse>(this.apiUrl);
  }
}