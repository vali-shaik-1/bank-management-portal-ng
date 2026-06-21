import {
  ChangeDetectorRef,
  Component,
  OnInit,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';



import { Loan }
from '../../../../shared/models/loan.model';

import { LoadingSpinnerComponent }
from '../../../../shared/components/loading-spinner/loading-spinner';

import { StatusBadgeComponent }
from '../../../../shared/components/status-badge/status-badge';
import { LoanService } from '../../../loans/services/services';
import { BackButtonComponent } from "../../../../shared/components/back-button/back-button";

@Component({
  selector: 'app-loan-review-list',
  standalone: true,
  imports: [
    CommonModule,
    LoadingSpinnerComponent,
    StatusBadgeComponent,
    BackButtonComponent
],
  templateUrl: './loan-review-list.html',
  styleUrl: './loan-review-list.css'
})
export class LoanReviewListComponent
implements OnInit {

  private readonly loanService =
    inject(LoanService);

  private readonly cdr =
    inject(ChangeDetectorRef);

  loans: Loan[] = [];

  isLoading = true;

  ngOnInit(): void {

    this.loadLoans();

  }

  loadLoans(): void {

    this.loanService
      .getLoans()
      .subscribe({

        next: data => {

          this.loans =
            data.filter(

              loan =>
                loan.status ===
                'PENDING'

            );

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

  approveLoan(
    loanId: number
  ): void {

    if (
      !confirm(
        'Approve this loan?'
      )
    ) {
      return;
    }

    this.loanService
      .updateLoanStatus(
        loanId,
        'APPROVED'
      )
      .subscribe({

        next: () => {

          alert(
            'Loan approved successfully'
          );

          this.loadLoans();

        }

      });

  }

  rejectLoan(
    loanId: number
  ): void {

    if (
      !confirm(
        'Reject this loan?'
      )
    ) {
      return;
    }

    this.loanService
      .updateLoanStatus(
        loanId,
        'REJECTED'
      )
      .subscribe({

        next: () => {

          alert(
            'Loan rejected successfully'
          );

          this.loadLoans();

        }

      });

  }

}