// import { HttpInterceptorFn } from '@angular/common/http';

// export const errorInterceptor: HttpInterceptorFn = (req, next) => {
//   return next(req);
// };

import { inject } from '@angular/core';
import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { ToastService } from '../services/toast'; // перевірте точну назву файлу

const STATUS_MESSAGES: Record<number, string> = {
400: 'Некоректний запит (400). Перевірте введені дані.',
  401: 'Необхідна авторизація (401). Увійдіть у систему.',
  403: 'Доступ заборонено (403). У вас недостатньо прав.',
  404: 'Запитуваний ресурс не знайдено (404).',
  408: 'Час очікування відповіді від сервера вичерпано (408). Спробуйте ще раз.',
  409: 'Конфлікт даних (409). Можливо, такий запис уже існує.',
  422: 'Помилка перевірки даних (422). Перевірте правильність заповнення полів.',
  429: 'Забагато запитів (429). Зачекайте трохи і спробуйте знову.',
  500: 'Внутрішня помилка сервера (500). Спробуйте пізніше.',
  502: 'Помилка шлюзу (502). Сервер тимчасово недоступний.',
  503: 'Сервіс тимчасово недоступний (503). Спробуйте пізніше.',
  504: 'Сервер не встиг відповісти вчасно (504). Спробуйте ще раз.',
};

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toastService = inject(ToastService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status >= 400 && error.status < 600) {
        const backendMessage =
          typeof error.error === 'string' && error.error.trim()
            ? error.error
            : error.error?.message;

        const message =
          STATUS_MESSAGES[error.status] ||
          backendMessage ||
          'Сталася помилка при завантаженні даних.';

        toastService.show(message);
      }

      return throwError(() => error);
    })
  );
};