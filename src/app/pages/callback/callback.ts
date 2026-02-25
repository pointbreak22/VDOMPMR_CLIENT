import {OAuthService} from 'angular-oauth2-oidc';
import {Component, computed, inject, Inject, OnInit, PLATFORM_ID} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import {AuthorizationService} from '../../services/authorization-service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-callback',
  standalone: true,
  imports: [],
  templateUrl: './callback.html',
  styleUrls: ['./callback.css'], // было styleUrl → должно быть styleUrls
})
export class Callback implements OnInit {
  private router = inject(Router);
  private oauth = inject(OAuthService);
  private authService = inject(AuthorizationService);
  private platformId = inject(PLATFORM_ID);

  // Используем сигнал из сервиса
  isAdmin = computed(() => this.authService.hasRole("Admin"));

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.processLogin();
    }
  }

  private async processLogin() {
    try {
      // 1. Пытаемся обработать параметры из URL (code, state)
      await this.oauth.loadDiscoveryDocumentAndTryLogin();

      if (this.oauth.hasValidAccessToken()) {
        // 2. Синхронизируем токены для SSR (как ты и делал)
        const idToken = this.oauth.getIdToken();
        if (idToken) {
          document.cookie = `id_token=${idToken}; path=/; SameSite=Lax; Secure`;
        }

        // 3. ПРИНУДИТЕЛЬНО обновляем состояние твоего AuthorizationService
        // чтобы сигналы (claims, isAdmin) пересчитались немедленно
        this.authService.refreshState();
        console.log(this.oauth.getIdentityClaims());
        // 4. Уходим на главную
        this.router.navigate(['/']);
      } else {
        console.warn('Токен не валиден после login callback');
      }
    } catch (err) {
      console.error('Ошибка в процессе callback:', err);
    }
  }
}
