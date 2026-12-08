import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';

import {   withInterceptors } from '@angular/common/http';
import { authInterceptor } from './interceptors/auth-interceptor'; // перевірте точну назву вашого файлу!
import {errorInterceptor  } from './interceptors/error-interceptor';


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),


    // Додайте provideHttpClient() у масив providers, щоб Angular міг видавати HttpClient через inject()
    // provideHttpClient(),

provideHttpClient(
      withInterceptors([authInterceptor, errorInterceptor])
    ),  
  ]
};
