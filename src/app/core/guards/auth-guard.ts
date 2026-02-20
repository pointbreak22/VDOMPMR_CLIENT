import { CanActivateFn, Router } from '@angular/router';
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {AuthorizationService} from '../../services/authorization-service';


export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthorizationService);
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  // SSR — пропускаем
  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  if (auth.isAuthenticated()) {
    return true;
  }

  return router.createUrlTree(['/']);
};
