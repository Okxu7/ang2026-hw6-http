// import { Service } from '@angular/core';

// @Service()
// export class Toast {}


import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private readonly _message = signal<string | null>(null);
  readonly message = this._message.asReadonly();

  private hideTimer: ReturnType<typeof setTimeout> | null = null;

  show(text: string, durationMs = 4000): void {
    this._message.set(text);

    if (this.hideTimer) {
      clearTimeout(this.hideTimer);
    }

    this.hideTimer = setTimeout(() => {
      this.close();
    }, durationMs);
  }

  close(): void {
    this._message.set(null);

    if (this.hideTimer) {
      clearTimeout(this.hideTimer);
      this.hideTimer = null;
    }
  }
}