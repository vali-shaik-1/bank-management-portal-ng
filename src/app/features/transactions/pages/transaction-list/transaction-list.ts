import {
  ChangeDetectorRef,
  Component,
  OnInit,
  inject
} from '@angular/core';

import { RouterLink } from '@angular/router';

import { TransactionService } from '../../services/transaction';
import { Transaction } from '../../../../shared/models/transaction.model';

import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge';
import { CommonModule } from '@angular/common';

import { BackButtonComponent } from "../../../../shared/components/back-button/back-button";

@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [
    RouterLink,
    PageHeaderComponent,
    EmptyStateComponent,
    LoadingSpinnerComponent,
    StatusBadgeComponent,
    CommonModule,
    BackButtonComponent
],
  templateUrl: './transaction-list.html',
  styleUrl: './transaction-list.css'
})
export class TransactionListComponent implements OnInit {

  private readonly transactionService =
    inject(TransactionService);

  transactions: Transaction[] = [];
 constructor(
   
    private cdr: ChangeDetectorRef //Change 1
  ) {}
  isLoading = true;

  ngOnInit(): void {

    this.transactionService
      .getTransactions()
      .subscribe({
        next: data => {

          console.log('TRANSACTIONS', data);

          this.transactions = data;
          this.isLoading = false;
          this.cdr.detectChanges();
        },
        error: error => {

          console.error(error);

          this.isLoading = false;

        }
      });

  }

}