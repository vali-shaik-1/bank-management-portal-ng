import {
  ChangeDetectorRef,
  Component,
  inject
} from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  Router,
  RouterLink
} from '@angular/router';



import { BackButtonComponent }
from '../../../../shared/components/back-button/back-button';
import { LoanService } from '../../services/services';
import { LoanType } from '../../../../shared/models/loan-request-type.model';

@Component({
  selector: 'app-loan-apply',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    BackButtonComponent,
    RouterLink
  ],
  templateUrl: './loan-apply.html',
  styleUrl: './loan-apply.css'
})
export class LoanApplyComponent {

  private readonly fb =
    inject(FormBuilder);

  private readonly router =
    inject(Router);

  private readonly loanService =
    inject(LoanService);

  private readonly cdr =
    inject(ChangeDetectorRef);

  isSubmitting = false;

  errorMessage = '';

  readonly loanForm =
    this.fb.nonNullable.group({

      loanType: [
        'HOME',
        Validators.required
      ],

      loanAmount: [
        '',
        [
          Validators.required,
          Validators.min(1000)
        ]
      ],

      interestRate: [
        '',
        [
          Validators.required,
          Validators.min(0.1)
        ]
      ],

      tenureMonths: [
        '',
        [
          Validators.required,
          Validators.min(1)
        ]
      ]

    });

  onSubmit(): void {

    if (this.loanForm.invalid) {

      this.loanForm.markAllAsTouched();

      return;

    }

    this.isSubmitting = true;

    const formValue =
      this.loanForm.getRawValue();

    this.loanService
      .applyLoan({

        loanType:
          formValue.loanType as LoanType,

        loanAmount:
          Number(
            formValue.loanAmount
          ),

        interestRate:
          Number(
            formValue.interestRate
          ),

        tenureMonths:
          Number(
            formValue.tenureMonths
          )

      })
      .subscribe({

        next: (response) => {

          this.router.navigate([
            '/loans/receipt',response.loanId
          ]);

            alert(
            'Loan applied successfully'
          );

        },

        error: error => {

          console.error(error);

          this.errorMessage =
            error.error?.message ??
            'Loan application failed';

          this.isSubmitting = false;

          alert(this.errorMessage);

          this.cdr.detectChanges();

        }

      });

  }

}