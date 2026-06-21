import {
  ChangeDetectorRef,
  Component,
  OnInit,
  inject
} from '@angular/core';

import { RouterLink } from '@angular/router';

import { CommonModule } from '@angular/common';


import { Loan } from '../../../../shared/models/loan.model';

import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge';
import { LoanService } from '../../services/services';
import { BackButtonComponent } from "../../../../shared/components/back-button/back-button";

@Component({
  selector: 'app-loan-list',
  standalone: true,
  imports: [
    RouterLink,
    CommonModule,
    PageHeaderComponent,
    EmptyStateComponent,
    LoadingSpinnerComponent,
    StatusBadgeComponent,
    BackButtonComponent
],
  templateUrl: './loan-list.html',
  styleUrl: './loan-list.css'
})
export class LoanListComponent
  implements OnInit {

  private readonly loanService =
    inject(LoanService);

  private readonly cdr =
    inject(ChangeDetectorRef);

  loans: Loan[] = [];

  isLoading = true;

  ngOnInit(): void {

    this.loanService
      .getMyLoans()
      .subscribe({
        next: data => {

          console.log('LOANS', data);

          this.loans = data;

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