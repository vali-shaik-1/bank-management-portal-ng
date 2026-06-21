import {
  ChangeDetectorRef,
  Component,
  OnInit,
  inject
} from '@angular/core';

import { RouterLink } from '@angular/router';



import { Beneficiary }
from '../../../../shared/models/beneficiary.model';

import { PageHeaderComponent }
from '../../../../shared/components/page-header/page-header';

import { EmptyStateComponent }
from '../../../../shared/components/empty-state/empty-state';
import { BeneficiaryService } from '../../services/services';
import { BackButtonComponent } from "../../../../shared/components/back-button/back-button";

@Component({
  selector: 'app-beneficiary-list',
  standalone: true,
  imports: [
    RouterLink,
    PageHeaderComponent,
    EmptyStateComponent,
    BackButtonComponent
],
  templateUrl: './beneficiary-list.html',
  styleUrl: './beneficiary-list.css'
})
export class BeneficiaryListComponent
  implements OnInit {

  private readonly beneficiaryService =
    inject(BeneficiaryService);

    private readonly cdr =
  inject(ChangeDetectorRef);

  beneficiaries: Beneficiary[] = [];

  ngOnInit(): void {

    this.loadBeneficiaries();

  }

  private loadBeneficiaries(): void {

    this.beneficiaryService
      .getMyBeneficiaries()
      .subscribe({

        next: data => {

          this.beneficiaries = data;
          console.log('BENEFICIARIES', data);
          this.cdr.detectChanges();

        },

        error: error => {

          console.error(error);
          this.cdr.detectChanges();

        }

      });

  }

  deleteBeneficiary(
    beneficiaryId: number
  ): void {

    const confirmed =
      confirm(
        'Delete beneficiary?'
      );

    if (!confirmed) {

      return;

    }

    this.beneficiaryService
      .deleteBeneficiary(
        beneficiaryId
      )
      .subscribe({

        next: () => {

          this.loadBeneficiaries();
          this.cdr.detectChanges();

        },

        error: error => {

          console.error(error);
          this.cdr.detectChanges();

        }

      });

  }

}