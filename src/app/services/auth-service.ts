import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { AuthConfig, OAuthService } from 'angular-oauth2-oidc';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  constructor(
    private oauth: OAuthService,
    private http: HttpClient
  ) {
    this.configureOAuth();

    if (this.isBrowser) {
      this.oauth.loadDiscoveryDocumentAndTryLogin();
    }
  }


  private configureOAuth() {
    const authConfig: AuthConfig = {
      issuer: environment.identityUrl,   // ← правильно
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
  loginOAuth() {
    if (this.isBrowser) {
      this.oauth.initCodeFlow();
    }
  }

  logout() {
    if (this.isBrowser) {
      this.oauth.logOut();
    }
  }

  getAccessToken(): string {
    return this.isBrowser ? this.oauth.getAccessToken() : '';
  }

  getIdentityClaims(): any {
    return this.isBrowser ? this.oauth.getIdentityClaims() : null;
  }

  isAuthenticated(): boolean {
    return this.isBrowser && this.oauth.hasValidAccessToken();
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
    return this.http.post(`${environment.apiUrl}/account/login`, {
      login: email,
      password
    }, { withCredentials: true }); // ← важно
  }
}
