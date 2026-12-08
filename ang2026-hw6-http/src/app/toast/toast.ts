// import { Component } from '@angular/core';

// @Component({
//   imports: [],
//   selector: 'app-toast',
//   styleUrl: './toast.css',
//   templateUrl: './toast.html',
// })
// export class Toast {}

import { Component, inject } from '@angular/core';
import { ToastService } from '../services/toast'; // перевірте точну назву файлу

@Component({
  selector: 'app-toast',
  imports: [],
  templateUrl: './toast.html',
  styleUrl: './toast.css',
})
export class Toast {
  readonly toastService = inject(ToastService);
}
