import {
  Component,
  inject
} from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Router } from '@angular/router';

import { BackButtonComponent } from '../../../../shared/components/back-button/back-button';

import { TransactionService } from '../../services/transaction';

import { TransactionRequest } from '../../../../shared/models/transaction-request.model';

@Component({
  selector: 'app-withdrawal',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    BackButtonComponent
  ],
  templateUrl: './withdrawal.html',
  styleUrl: './withdrawal.css'
})
export class WithdrawalComponent {

  private readonly fb =
    inject(FormBuilder);

  private readonly router =
    inject(Router);

  private readonly transactionService =
    inject(TransactionService);

  isSubmitting = false;

  readonly withdrawalForm =
    this.fb.nonNullable.group({

      fromAccountId: [
        '',
        Validators.required
      ],

      amount: [
        '',
        [
          Validators.required,
          Validators.min(1)
        ]
      ],

      description: [
        '',
        Validators.required
      ]

    });

  onSubmit(): void {

    if (this.withdrawalForm.invalid) {

      this.withdrawalForm.markAllAsTouched();
      return;

    }

    this.isSubmitting = true;

    const formValue =
      this.withdrawalForm.getRawValue();

    const request: TransactionRequest = {

      amount: Number(
        formValue.amount
      ),

      fromAccountId: Number(
        formValue.fromAccountId
      ),

      toAccountId: 0,

      transactionType: 'WITHDRAWAL',

      description:
        formValue.description

    };

    this.transactionService
      .createTransaction(request)
      .subscribe({

        next: response => {

          console.log(
            'WITHDRAWAL SUCCESS',
            response
          );

          alert(
            'Withdrawal completed successfully'
          );

          this.router.navigate([
            '/transactions/receipt',
            response.transactionId
          ]);

        },

        error: error => {

          console.error(
            'WITHDRAWAL ERROR',
            error
          );

          this.isSubmitting = false;

        }

      });

  }

}