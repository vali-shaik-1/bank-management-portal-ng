
import {
  ChangeDetectorRef,
  Component,
  OnInit,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { PageHeaderComponent }
  from '../../../shared/components/page-header/page-header';

import { AccountService }
  from '../../accounts/services/account';



import { LoanService } from '../../loans/services/services';
import { BeneficiaryService } from '../../beneficiaries/services/services';
import { TransactionService } from '../../transactions/services/transaction';
import { Transaction } from '../../../shared/models/transaction.model';
import { UserService } from '../../users/services/services';
import { TitleCasePipe } from '../../../shared/pipes/title-case-pipe';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [CommonModule,
    RouterLink, PageHeaderComponent,TitleCasePipe],
  templateUrl: './dashboard-home.html',
  styleUrl: './dashboard-home.css',

})
export class DashboardHomeComponent implements OnInit {

  private readonly accountService =
    inject(AccountService);

  private readonly loanService =
    inject(LoanService);

  private readonly beneficiaryService =
    inject(BeneficiaryService);

  private readonly transactionService =
    inject(TransactionService);

    private readonly userService =
  inject(UserService);

  private readonly cdr =
    inject(ChangeDetectorRef);


  totalAccounts = 0;

  totalBalance = 0;

  activeLoans = 0;

  totalBeneficiaries = 0;

  showBalance = false;

  currentDateTime = '';

  recentTransactions: Transaction[] = [];

  greeting = '';

  currentDate = '';

  currentTime = '';

  userName = ''


  ngOnInit(): void {

    this.loadDashboardData();

    this.updateCurrentTime();

    this.loadDashboardData();

    this.updateDateTime();

    this.loadCurrentUser();


    setInterval(() => {

      this.updateCurrentTime();
      this.updateDateTime();

    }, 1000);

  }

private loadCurrentUser(): void {

  this.userService
    .getCurrentUser()
    .subscribe({

      next: user => {

        this.userName =
          user.firstName;

        this.cdr.detectChanges();

      },

      error: error => {

        console.error(error);

      }

    });

}

  private updateDateTime(): void {

    const now = new Date();

    const hour = now.getHours();

    if (hour < 12) {

      this.greeting =
        'Good Morning';

    }

    else if (hour < 18) {

      this.greeting =
        'Good Afternoon';

    }

    else {

      this.greeting =
        'Good Evening';

    }

    this.currentDate =
      now.toLocaleDateString(
        'en-IN',
        {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        }
      );

    this.currentTime =
      now.toLocaleTimeString(
        'en-IN',
        {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        }
      );

  }

  private loadDashboardData(): void {

    this.accountService
      .getAccounts()
      .subscribe({

        next: accounts => {

          this.totalAccounts =
            accounts.length;

          this.totalBalance =
            accounts.reduce(

              (sum, account) =>

                sum + account.balance,

              0

            );

          this.cdr.detectChanges();

        }

      });

    this.loanService
      .getMyLoans()
      .subscribe({

        next: loans => {

          this.activeLoans =
            loans.filter(

              loan =>

                loan.status ===
                'APPROVED'

            ).length;

          this.cdr.detectChanges();

        }

      });


    this.transactionService
      .getTransactions()
      .subscribe({

        next: transactions => {

          this.recentTransactions =
            transactions
              .sort(
                (a, b) =>
                  b.transactionId -
                  a.transactionId
              )
              .slice(0, 5);

          this.cdr.detectChanges();

        },

        error: error => {

          console.error(error);

        }

      });


    this.beneficiaryService
      .getMyBeneficiaries()
      .subscribe({

        next: beneficiaries => {

          this.totalBeneficiaries =
            beneficiaries.length;

          this.cdr.detectChanges();

        }

      });

  //     this.profileService
  // .getMyProfile()
  // .subscribe({

  //   next: profile => {

  //     this.userName =
  //       profile.firstName;

  //   }

  // });

  }

  private updateCurrentTime(): void {

    this.currentDateTime =
      new Date().toLocaleString(
        'en-IN',
        {
          timeZone: 'Asia/Kolkata'
        }
      );

  }


  toggleBalance(): void {

    this.showBalance =
      !this.showBalance;

  }

  getGreeting(): string {

    const hour = new Date().getHours();

    if (hour < 12) {
      return 'Good Morning';
    }

    if (hour < 18) {
      return 'Good Afternoon';
    }

    return 'Good Evening';

  }


  // stats = [

  //   {
  //     title: 'Accounts',
  //     value: 12,
  //     icon: 'bi-bank'
  //   },

  //   {
  //     title: 'Transactions',
  //     value: 245,
  //     icon: 'bi-arrow-left-right'
  //   },

  //   {
  //     title: 'Loans',
  //     value: 8,
  //     icon: 'bi-cash-stack'
  //   },

  //   {
  //     title: 'Beneficiaries',
  //     value: 15,
  //     icon: 'bi-people'
  //   }
  // ];


}