import {Component, computed, inject} from '@angular/core';
import {AuthorizationService} from '../../services/authorization-service';

@Component({
  selector: 'app-my-page',
  imports: [],
  templateUrl: './my-page.component.html',
  styleUrl: './my-page.component.css',
})
export class MyPage {
  authorizationService = inject(AuthorizationService);

  isAdmin = computed(() => this.authorizationService.hasRole("Admin"));
}
