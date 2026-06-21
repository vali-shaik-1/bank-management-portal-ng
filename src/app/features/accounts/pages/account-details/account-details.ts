import {
  ChangeDetectorRef,
  Component,
  OnInit,
  inject
} from '@angular/core';

import { ActivatedRoute } from '@angular/router';

import { AccountService } from '../../services/account';
import { Account } from '../../../../shared/models/account.model';

import { BackButtonComponent } from '../../../../shared/components/back-button/back-button';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner';
import { StatusBadgeComponent } from '../../../../shared/components/status-badge/status-badge';

@Component({
  selector: 'app-account-details',
  standalone: true,
  imports: [
    BackButtonComponent,
    LoadingSpinnerComponent,
    StatusBadgeComponent
  ],
  templateUrl: './account-details.html',
  styleUrl: './account-details.css',

})
export class AccountDetailsComponent implements OnInit {

  private readonly route = inject(ActivatedRoute);
  private readonly accountService = inject(AccountService);


   constructor(
   
    private cdr: ChangeDetectorRef //Change 1
  ) {}
  account: Account | null = null;

  isLoading = true;

  ngOnInit(): void {

    const accountId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.accountService
      .getAccountById(accountId)
      .subscribe({
        next: data => {
console.log('ACCOUNT DETAILS', data);


          this.account = data;
          this.isLoading = false;
          this.cdr.detectChanges();
        },
        error: error => {

          console.error(error);
           console.error('ACCOUNT DETAILS ERROR', error);
          this.isLoading = false;

        }
      });

  }

}