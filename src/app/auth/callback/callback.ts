import {OAuthService} from 'angular-oauth2-oidc';
import {Component, Inject, PLATFORM_ID} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';

@Component({
  selector: 'app-callback',
  standalone: true,
  imports: [],
  templateUrl: './callback.html',
  styleUrls: ['./callback.css'], // было styleUrl → должно быть styleUrls
})
export class Callback {
  constructor(
    private oauth: OAuthService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    if (isPlatformBrowser(this.platformId)) {
      this.oauth.tryLoginCodeFlow().then(() => {
        window.location.href = '/'; // или редирект на защищённую страницу
      });
    }
  }
}
