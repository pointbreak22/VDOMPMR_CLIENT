import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { catchError, throwError } from 'rxjs';
import { OAuthService } from 'angular-oauth2-oidc';

import { environment } from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const platformId = inject(PLATFORM_ID);
  const oauthService = inject(OAuthService);

  // 🔹 SSR — пропускаем
  if (!isPlatformBrowser(platformId)) {
    return next(req);
  }

  const token = oauthService.getAccessToken();
  const isAuthenticated = oauthService.hasValidAccessToken();

  const isApiUrl =
    req.url.startsWith(environment.apiUrl) ||
    req.url.startsWith('/api');

  let authReq = req;

  if (token && isAuthenticated && isApiUrl) {
    authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {

      if (error.status === 401) {
        // если токен просрочен — делаем logout через OAuth
        oauthService.logOut();
      }

      return throwError(() => error);
    })
  );
};
