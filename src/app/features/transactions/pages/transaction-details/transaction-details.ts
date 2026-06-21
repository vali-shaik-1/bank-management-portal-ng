import {
  ChangeDetectorRef,
  Component,
  OnInit,
  inject,

} from '@angular/core';

import { ActivatedRoute } from '@angular/router';

import { TransactionService } from '../../services/transaction';

import { Transaction } from '../../../../shared/models/transaction.model';

import { BackButtonComponent } from '../../../../shared/components/back-button/back-button';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge';
import { CommonModule } from '@angular/common';
import { Location } from '@angular/common';

@Component({
  selector: 'app-transaction-details',
  standalone: true,
  imports: [
    BackButtonComponent,
    LoadingSpinnerComponent,
    StatusBadgeComponent,
    CommonModule,
  ],
  templateUrl: './transaction-details.html',
  styleUrl: './transaction-details.css'
})
export class TransactionDetailsComponent implements OnInit {

  private readonly route = inject(ActivatedRoute);

  private readonly transactionService =
    inject(TransactionService);

  private readonly cdr =
    inject(ChangeDetectorRef);


  transaction: Transaction | null = null;

  isLoading = true;

  // constructor(
  //   private cdr: ChangeDetectorRef //Change 1
  // ) { }
  ngOnInit(): void {

    const transactionId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.transactionService
      .getTransactionById(transactionId)
      .subscribe({
        next: data => {

          this.transaction = data;
          this.isLoading = false;
          this.cdr.detectChanges();
        },
        error: error => {

          console.error(error);
          this.isLoading = false;
          this.cdr.detectChanges();

        }
      });

  }

}