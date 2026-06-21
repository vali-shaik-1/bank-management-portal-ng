import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
    {
        path: 'login',
        loadChildren: () =>
            import('./features/auth/auth.routes').then(
                (m) => m.AUTH_ROUTES
            ),
    },

    {
        path: 'dashboard',
        canActivate: [authGuard],
        loadChildren: () =>
            import('./features/dashboard/dashboard.routes').then(
                (m) => m.DASHBOARD_ROUTES
            ),
    },
    {
        path: 'profile',
        canActivate: [authGuard],
        loadChildren: () =>
            import('./features/profile/profile.routes')
                .then(m => m.PROFILE_ROUTES)
    },
    {
        path: 'accounts',
        canActivate: [authGuard],
        loadChildren: () =>
            import('./features/accounts/accounts.routes')
                .then(m => m.ACCOUNTS_ROUTES)
    },

    {
        path: 'transactions',
        canActivate: [authGuard],
        loadChildren: () =>
            import('./features/transactions/transaction.routes')
                .then(m => m.TRANSACTIONS_ROUTES)
    },

    {
        path: 'beneficiaries',
        canActivate: [authGuard],
        loadChildren: () =>
            import(
                './features/beneficiaries/beneficiaries.routes'
            ).then(
                m => m.BENEFICIARIES_ROUTES
            )
    },

    {
        path: 'loans',
        canActivate: [authGuard],
        loadChildren: () =>
            import(
                './features/loans/loans.routes'
            ).then(
                m => m.LOANS_ROUTES
            )
    },

    {
        path: 'loan-review',
        canActivate: [authGuard],
        loadChildren: () =>
            import('./features/loan-review/loan-review.routes')
                .then(m => m.LOAN_REVIEW_ROUTES)
    }
    ,

    {
        path: 'users',
        canActivate: [authGuard],
        loadChildren: () =>
            import(
                './features/users/users.routes'
            ).then(
                m => m.USERS_ROUTES
            )
    },
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
    },

    {
        path: '**',
        redirectTo: 'login',
    },
];