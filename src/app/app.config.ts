import {ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import {provideHttpClient, withFetch, withInterceptors} from '@angular/common/http';
import {authInterceptor} from './core/interceptors/auth.interceptor';
import {errorInterceptor} from './core/interceptors/error.interceptor';
import {provideAnimations} from '@angular/platform-browser/animations';
import {OAuthModule} from 'angular-oauth2-oidc';


export const appConfig: ApplicationConfig = {
  providers: [
    importProvidersFrom(
      OAuthModule.forRoot()   // ✅ вот здесь правильно
    ),

    provideHttpClient(
      withFetch(),
      withInterceptors([authInterceptor, errorInterceptor]) // Добавляет JWT токен ко всем запросам автоматически
    ),
    provideAnimations(),

    provideBrowserGlobalErrorListeners(),
    provideRouter(routes), provideClientHydration(withEventReplay())
  ]
};
