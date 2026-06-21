import {
  ChangeDetectorRef,
  Component,
  OnInit,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

import { TransactionService } from '../../services/transaction';

import { Transaction } from '../../../../shared/models/transaction.model';

import { BackButtonComponent } from '../../../../shared/components/back-button/back-button';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge';

@Component({
  selector: 'app-transaction-receipt',
  standalone: true,
  imports: [
    CommonModule,
    BackButtonComponent,
    LoadingSpinnerComponent,
    StatusBadgeComponent,
    RouterLink
  ],
  templateUrl: './transaction-receipt.html',
  styleUrl: './transaction-receipt.css'
})
export class TransactionReceiptComponent
  implements OnInit {

  private readonly route =
    inject(ActivatedRoute);

  private readonly transactionService =
    inject(TransactionService);

    private readonly cdr =
  inject(ChangeDetectorRef);

  transaction: Transaction | null = null;

  isLoading = true;

  ngOnInit(): void {

    const transactionId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    console.log('TRANSACTION RECEIPT ID', transactionId);

    this.transactionService
      .getTransactionById(transactionId)
      .subscribe({

        next: response => {

          console.log('RECEIPT DATA', response);
          this.transaction = response;
          this.isLoading = false;
          this.cdr.detectChanges();

        },

        error: error => {

          console.error('RECEIPT ERROR', error);
          this.isLoading = false;
          this.cdr.detectChanges();
        }

      });

  }

  printReceipt(): void {

    window.print();

  }

}