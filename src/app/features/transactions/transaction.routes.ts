import { Routes } from '@angular/router';

import { TransactionListComponent } from './pages/transaction-list/transaction-list';
import { TransactionDetailsComponent } from './pages/transaction-details/transaction-details';
import { DepositComponent } from './pages/deposit/deposit';
import { WithdrawalComponent } from './pages/withdrawal/withdrawal';
import { TransferComponent } from './pages/transfer/transfer';
import { TransactionReceiptComponent } from './pages/transaction-receipt/transaction-receipt';

export const TRANSACTIONS_ROUTES: Routes = [

  {
    path: 'deposit',
    component: DepositComponent
  },

  {
    path: 'withdrawal',
    component: WithdrawalComponent
  },

  {
    path: 'transfer',
    component: TransferComponent
  },

  {
    path: ':id',
    component: TransactionDetailsComponent
  },

  {
    path: 'receipt/:id',
    component: TransactionReceiptComponent
  },
  {
    path: '',
    component: TransactionListComponent
  }

];