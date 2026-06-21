import { Routes } from '@angular/router';

import { LoanReviewListComponent }
from './pages/loan-review-list/loan-review-list';

export const LOAN_REVIEW_ROUTES: Routes = [

  {
    path: '',
    component: LoanReviewListComponent
  }

];