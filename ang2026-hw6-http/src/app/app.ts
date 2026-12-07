import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Posts } from './posts/posts';

import { AuthTest } from './auth-test/auth-test'; // 1. Додайте імпорт


@Component({
  imports: [RouterOutlet,Posts,  AuthTest],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ang2026-hw6-http');
}
 

 