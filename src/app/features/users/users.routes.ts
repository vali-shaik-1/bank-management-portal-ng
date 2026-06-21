import { Routes } from '@angular/router';

import { UserListComponent }
    from './pages/user-list/user-list';

import { UserDetailsComponent }
    from './pages/user-details/user-details';
import { UserCreateComponent } from './pages/user-create/user-create';

export const USERS_ROUTES: Routes = [

    {
        path: '',
        component: UserListComponent
    },

    {
        path: 'create',
        component: UserCreateComponent
    },

    {
        path: ':id',
        component: UserDetailsComponent
    },

];