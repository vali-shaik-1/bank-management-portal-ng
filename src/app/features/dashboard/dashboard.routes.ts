import { Routes } from '@angular/router';

import { DashboardLayoutComponent } from '../../layout/dashboard-layout/dashboard-layout';
import { DashboardHomeComponent } from './dashboard-home/dashboard-home';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    component: DashboardLayoutComponent,
    children: [
      {
        path: '',
        component: DashboardHomeComponent
      }
    ]
  }
];