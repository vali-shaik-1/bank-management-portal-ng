import {
  ChangeDetectorRef,
  Component,
  OnInit,
  inject
} from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Router,RouterLink } from '@angular/router';

import { AccountService }
from '../../../accounts/services/account';



import { Account }
from '../../../../shared/models/account.model';

import { BackButtonComponent }
from '../../../../shared/components/back-button/back-button';
import { BeneficiaryService } from '../../services/services';

@Component({
  selector: 'app-beneficiary-create',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    BackButtonComponent,
    RouterLink
  ],
  templateUrl: './beneficiary-create.html',
  styleUrl: './beneficiary-create.css'
})
export class BeneficiaryCreateComponent
  implements OnInit {

  private readonly fb =
    inject(FormBuilder);

  private readonly router =
    inject(Router);

  private readonly cdr =
    inject(ChangeDetectorRef);

  private readonly accountService =
    inject(AccountService);

  private readonly beneficiaryService =
    inject(BeneficiaryService);

  accounts: Account[] = [];

  isSubmitting = false;

  errorMessage = '';

  readonly beneficiaryForm =
    this.fb.nonNullable.group({

      ownerUserId: [
        '',
        Validators.required
      ],

      beneficiaryAccountId: [
        '',
        Validators.required
      ],

      nickName: [
        '',
        [
          Validators.required,
          Validators.maxLength(50)
        ]
      ]

    });

  ngOnInit(): void {

    this.accountService
      .getAccounts()
      .subscribe({

        next: data => {

          this.accounts = data;

          this.cdr.detectChanges();

        }

      });

  }

  onSubmit(): void {

    if (
      this.beneficiaryForm.invalid
    ) {

      this.beneficiaryForm
        .markAllAsTouched();

      return;

    }

    const formValue =
      this.beneficiaryForm.getRawValue();

    this.isSubmitting = true;

    this.beneficiaryService
      .createBeneficiary({

        ownerUserId: Number(
          formValue.ownerUserId
        ),

        beneficiaryAccountId:
          Number(
            formValue
              .beneficiaryAccountId
          ),

        nickName:
          formValue.nickName

      })
      .subscribe({

        next: () => {

          this.router.navigate([
            '/beneficiaries'
          ]);

        },

        error: error => {

          console.error(error);

          this.errorMessage =
            error.error?.message ??
            'Unable to create beneficiary';

          this.isSubmitting =
            false;

          this.cdr.detectChanges();

        }

      });

  }

}