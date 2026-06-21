import {
  ChangeDetectorRef,
  Component,
  OnInit,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { ActivatedRoute, RouterLink } from '@angular/router';


import { Loan } from '../../../../shared/models/loan.model';

import { BackButtonComponent } from '../../../../shared/components/back-button/back-button';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge';
import { LoanService } from '../../services/services';

@Component({
  selector: 'app-loan-receipt',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    BackButtonComponent,
    LoadingSpinnerComponent,
    StatusBadgeComponent
  ],
  templateUrl: './loan-receipt.html',
  styleUrl: './loan-receipt.css'
})
export class LoanReceiptComponent
  implements OnInit {

  private readonly route =
    inject(ActivatedRoute);

  private readonly loanService =
    inject(LoanService);

  private readonly cdr =
    inject(ChangeDetectorRef);

  loan: Loan | null = null;

  isLoading = true;

  ngOnInit(): void {

    const loanId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.loanService
      .getLoanById(loanId)
      .subscribe({

        next: data => {

          this.loan = data;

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

  printReceipt(): void {

    window.print();

  }

}