import {
  ChangeDetectorRef,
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

import { TransactionService } from '../../services/transaction';

import { BackButtonComponent } from '../../../../shared/components/back-button/back-button';


import { Account } from '../../../../shared/models/account.model';

import { AccountService }
  from '../../../accounts/services/account';

@Component({
  selector: 'app-transfer',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    BackButtonComponent
  ],
  templateUrl: './transfer.html',
  styleUrl: './transfer.css'
})
export class TransferComponent implements OnInit {

  private readonly fb =
    inject(FormBuilder);

  private readonly router =
    inject(Router);

  private readonly transactionService =
    inject(TransactionService);

  private readonly accountService =
    inject(AccountService);

  private readonly cdr =
    inject(ChangeDetectorRef);


    accounts: Account[] = [];

  isSubmitting = false;

  errorMessage = '';

  successMessage = '';

  readonly transferForm =
    this.fb.nonNullable.group({

      fromAccountId: [
        '',
        Validators.required
      ],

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
        [
          Validators.required,
          Validators.maxLength(200)
        ]
      ]

    });


     ngOnInit(): void {

    this.accountService
      .getAccounts()
      .subscribe({

        next: data => {

          this.accounts = data;

        }

      });

      

  }

  onSubmit(): void {

    if (this.transferForm.invalid) {

      this.transferForm.markAllAsTouched();
      return;

    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.transactionService
      .createTransaction({

        ...this.transferForm.getRawValue(),

        fromAccountId: Number(
          this.transferForm.value.fromAccountId
        ),

        toAccountId: Number(
          this.transferForm.value.toAccountId
        ),

        amount: Number(
          this.transferForm.value.amount
        ),

        transactionType: 'TRANSFER'

      })
      .subscribe({

        next: response => {

          console.log(
            'TRANSFER SUCCESS',
            response
          );

          this.successMessage = 'Transfer completed successfully';
          this.isSubmitting = false;
          this.cdr.detectChanges();

          this.router.navigate([
            '/transactions/receipt',
            response.transactionId
          ]);

        },

        error: error => {
          console.error(error);

          this.errorMessage =
            error.error?.message ??
            'Transaction failed';

          this.isSubmitting = false;

          this.cdr.detectChanges();

        }

      });

  }

}