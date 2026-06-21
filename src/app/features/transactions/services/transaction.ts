import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../../environment';

import { Transaction } from '../../../shared/models/transaction.model';
import { TransactionRequest }
from '../../../shared/models/transaction-request.model';
@Injectable({
  providedIn: 'root'
})
export class TransactionService {

  private readonly http = inject(HttpClient);

  getTransactions(): Observable<Transaction[]> {

    return this.http.get<Transaction[]>(
      `${environment.apiUrl}/transactions`
    );

  }

  getTransactionById(
    transactionId: number
  ): Observable<Transaction> {

    return this.http.get<Transaction>(
      `${environment.apiUrl}/transactions/${transactionId}`
    );

  }


  createTransaction(
  request: TransactionRequest
): Observable<Transaction> {

  return this.http.post<Transaction>(
    `${environment.apiUrl}/transactions`,
    request
  );

}

}