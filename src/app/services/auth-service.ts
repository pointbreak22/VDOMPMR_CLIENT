import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { AuthConfig, OAuthService } from 'angular-oauth2-oidc';
import {Observable, Subject, tap} from 'rxjs';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private platformId = inject(PLATFORM_ID);
  public isBrowser = isPlatformBrowser(this.platformId);



  constructor(
    private http: HttpClient,
    private oauth: OAuthService // ✅ inject через конструктор
  ) {}


  initOAuth(): void {
    if (!this.isBrowser) return;

    this.configureOAuth();
    this.oauth.loadDiscoveryDocumentAndTryLogin();
  }



  private configureOAuth(): void {
    const authConfig: AuthConfig = {
      issuer: environment.identityUrl,
      redirectUri: environment.redirectUri,
      clientId: 'angular_spa',
      responseType: 'code',
      scope: 'openid profile email roles resource_api',
      showDebugInformation: !environment.production,
      requireHttps: !environment.production,
    };
    this.oauth.configure(authConfig);
  }
  /** Запускает Authorization Code Flow + PKCE */
  loginOAuth(): void {
    if (this.isBrowser && this.oauth) {
      this.oauth.initCodeFlow();
    }
  }


  logout() {
    if (this.isBrowser && this.oauth) {
      this.oauth.logOut();
    }
  }
  getAccessToken(): string {
    return this.oauth?.getAccessToken() ?? '';
  }

  getIdentityClaims(): any {
    if (!this.isBrowser || !this.oauth) return null;
    return this.oauth.getIdentityClaims();
  }

  isAuthenticated(): boolean {
    if (!this.isBrowser || !this.oauth) return false;
    return this.oauth.hasValidAccessToken();
  }


  /** Регистрация через API */
  register(email: string, password: string): Observable<any> {
    // Логин = email на сервере, ничего не передаем лишнего
    return this.http.post(`${environment.apiUrl}/account/register`, {
      email,
      password
    });
  }

  /** API login, ставит cookie для OpenIddict */
  loginApi(email: string, password: string): Observable<any> {
    return this.http.post<any>(`${environment.apiUrl}/account/login`, {
      login: email,
      password
    },
      { withCredentials: true }).pipe(
      tap(response => {
        if (this.isBrowser && response.id_token) {
          // 1. В localStorage (для работы OAuthService)
          localStorage.setItem('id_token', response.id_token);

          // 2. В Cookie (для работы SSR при обновлении страницы)
          // Ставим Secure и SameSite=Lax. Она НЕ HttpOnly, чтобы SSR мог её прочитать
          document.cookie = `id_token=${response.id_token}; path=/; SameSite=Lax; Secure`;

          (this.oauth?.events as any as Subject<any>).next({ type: 'token_received' });
        }
      })
    );
  }

  get oauthEvents$() {
    if (!this.isBrowser || !this.oauth) return null;
    return this.oauth.events;
  }
}
