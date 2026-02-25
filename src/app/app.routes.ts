import { Routes } from '@angular/router';
import {MyPage} from './pages/mypage/my-page.component';
import {AdminLayout} from './layouts/admin-layout/admin-layout';
import {authGuard} from './core/guards/auth-guard';
import {Orders} from './pages/orders/orders';
import {roleGuard} from './core/guards/role-guard';
import {Callback} from './pages/callback/callback';


export const routes: Routes = [

  { path: '', component: MyPage },

  {
    path: 'my-orders',
    component: Orders,
    canActivate: [authGuard] // Сюда попадет любой user/admin
  },
  {
    path: 'admin',
    component: AdminLayout,
    canActivate: [roleGuard],
    data: { roles: ['Admin'] }
  },
  { path: 'auth/callback', component: Callback }, // ← здесь
];
