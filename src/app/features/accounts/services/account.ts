import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../../environment';

import { Account } from '../../../shared/models/account.model';

@Injectable({
  providedIn: 'root'
})
export class AccountService {

  private readonly http = inject(HttpClient);

  getAccounts(): Observable<Account[]> {

    return this.http.get<Account[]>(
      `${environment.apiUrl}/accounts`
    );

  }

  getAccountById(
    accountId: number
  ): Observable<Account> {

    return this.http.get<Account>(
      `${environment.apiUrl}/accounts/${accountId}`
    );

  }

}