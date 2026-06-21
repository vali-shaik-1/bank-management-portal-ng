import {
  ChangeDetectorRef,
  Component,
  OnInit,
  inject
} from '@angular/core';

import { RouterLink } from '@angular/router';

import { AccountService } from '../../services/account';
import { Account } from '../../../../shared/models/account.model';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header';
import { LoadingSpinnerComponent } from '../../../../shared/components/loading-spinner/loading-spinner';
import { CommonModule } from '@angular/common';
import { StatusBadgeComponent } from "../../../../shared/components/status-badge/status-badge";
import { BackButtonComponent } from "../../../../shared/components/back-button/back-button";

@Component({
  selector: 'app-account-list',
  standalone: true,
  imports: [
    RouterLink,
    PageHeaderComponent,
    EmptyStateComponent,
    LoadingSpinnerComponent,
    CommonModule,
    StatusBadgeComponent,
    BackButtonComponent
],
  templateUrl: './account-list.html',
  styleUrl: './account-list.css'
})
export class AccountListComponent implements OnInit {

  private readonly accountService =
    inject(AccountService);

    isLoading = true;
  accounts: Account[] = [];


    constructor(
   
    private cdr: ChangeDetectorRef //Change 1
  ) {}

  ngOnInit(): void {
    console.log('ACCOUNT LIST INIT');
    this.accountService
      .getAccounts()
      .subscribe({
        next: data => {
          this.accounts = data;
          this.isLoading = false;
          this.cdr.detectChanges();
          console.log('ACCOUNTS', data);
        },
        error: error => {
          console.error(error);
          console.error('account error', error);
          this.isLoading = false;
        }
      });

  }
}