import { Routes } from '@angular/router';

import { AccountListComponent } from './pages/account-list/account-list';
import { AccountDetailsComponent } from './pages/account-details/account-details';

export const ACCOUNTS_ROUTES: Routes = [
  {
    path: '',
    component: AccountListComponent
  },
  {
    path: ':id',
    component: AccountDetailsComponent
  }
];