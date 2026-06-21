import { Routes } from '@angular/router';

import { LoanListComponent }
  from './pages/loan-list/loan-list';

import { LoanDetailsComponent }
  from './pages/loan-details/loan-details';

import { LoanApplyComponent }
  from './pages/loan-apply/loan-apply';
import { LoanReceiptComponent } from './pages/loan-receipt/loan-receipt';

export const LOANS_ROUTES: Routes = [

  {
    path: '',
    component: LoanListComponent
  },

  {
    path: 'apply',
    component: LoanApplyComponent
  },

  {
    path: 'receipt/:id',
    component: LoanReceiptComponent
  },
  {
    path: ':id',
    component: LoanDetailsComponent
  },


];