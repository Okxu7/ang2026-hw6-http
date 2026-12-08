import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Posts } from './posts/posts';

import { AuthTest } from './auth-test/auth-test'; // 1. Додайте імпорт
import { Toast } from './toast/toast';

import {  inject } from '@angular/core'; // 1. Додайте inject сюди
import { HttpClient } from '@angular/common/http'; // 2. Додайте цей рядок

@Component({
  imports: [RouterOutlet,Posts,  AuthTest, Toast],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ang2026-hw6-http');


  private readonly http = inject(HttpClient);

  triggerError(status: number): void {
    this.http.get(`https://httpbin.org/status/${status}`).subscribe({
      error: () => {
        // Помилку вже перехопив і показав у Toast наш errorInterceptor
      },
    });
  }
}
 

 