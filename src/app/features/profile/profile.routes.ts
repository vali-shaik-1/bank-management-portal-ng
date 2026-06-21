import { Routes } from '@angular/router';

import { ProfileViewComponent } from './pages/profile-view/profile-view';
import { ProfileEditComponent } from './pages/profile-edit/profile-edit';

export const PROFILE_ROUTES: Routes = [
  {
    path: '',
    component: ProfileViewComponent
  },
  {
    path: 'edit',
    component: ProfileEditComponent
  }
];