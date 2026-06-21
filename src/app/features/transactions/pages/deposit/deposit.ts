import {
  Component,
  inject,
  OnInit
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
import { AccountService } from '../../../accounts/services/account';
import { Account } from '../../../../shared/models/account.model';

@Component({
  selector: 'app-deposit',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    BackButtonComponent
  ],
  templateUrl: './deposit.html',
  styleUrl: './deposit.css'
})
export class DepositComponent implements OnInit {

  private readonly fb =
    inject(FormBuilder);

  private readonly router =
    inject(Router);

  private readonly transactionService =
    inject(TransactionService);

  private readonly accountService =
    inject(AccountService);

  accounts: Account[] = [];

  ngOnInit(): void {

    this.accountService
      .getAccounts()
      .subscribe({

        next: data => {

          this.accounts = data;

        }

      });

  }

  isSubmitting = false;

  readonly depositForm =
    this.fb.nonNullable.group({

      toAccountId: [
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

    if (this.depositForm.invalid) {

      this.depositForm.markAllAsTouched();
      return;

    }

    this.isSubmitting = true;

    const formValue =
      this.depositForm.getRawValue();

    const request: TransactionRequest = {

      amount: Number(
        formValue.amount
      ),

      fromAccountId: 0,

      toAccountId: Number(
        formValue.toAccountId
      ),

      transactionType: 'DEPOSIT',

      description:
        formValue.description

    };

    this.transactionService
      .createTransaction(request)
      .subscribe({

        next: response => {

          console.log(
            'DEPOSIT SUCCESS',
            response
          );

          alert(
            'Deposit completed successfully'
          );

          this.router.navigate([
            '/transactions/receipt',
            response.transactionId
          ]);

        },

        error: error => {

          console.error(
            'DEPOSIT ERROR',
            error
          );

          this.isSubmitting = false;

        }

      });

  }

}