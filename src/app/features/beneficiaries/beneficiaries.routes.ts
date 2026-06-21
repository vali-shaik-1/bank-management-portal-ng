import { Routes } from '@angular/router';
import { BeneficiaryListComponent } from './pages/beneficiary-list/beneficiary-list';
import { BeneficiaryCreateComponent } from './pages/beneficiary-create/beneficiary-create';
import { BeneficiaryDetailsComponent } from './pages/beneficiary-details/beneficiary-details';
import { BeneficiaryEditComponent } from './pages/beneficiary-edit/beneficiary-edit';


export const BENEFICIARIES_ROUTES: Routes = [

  {
    path: '',
    component: BeneficiaryListComponent
  },

  {
    path: 'create',
    component: BeneficiaryCreateComponent
  },

  {
    path: ':id',
    component: BeneficiaryDetailsComponent
  },

  // {
  //   path: ':id/edit',
  //   component: BeneficiaryEditComponent
  // }

];