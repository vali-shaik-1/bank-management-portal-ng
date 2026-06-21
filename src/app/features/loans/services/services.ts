import {
    inject,
    Injectable
} from '@angular/core';

import {
    HttpClient
} from '@angular/common/http';

import {
    Observable
} from 'rxjs';

import {
    environment
} from '../../../../environment';

import {
    Loan
} from '../../../shared/models/loan.model';

import {
    LoanRequest
} from '../../../shared/models/loan-request.model';

@Injectable({
    providedIn: 'root'
})
export class LoanService {

    private readonly http =
        inject(HttpClient);

    getLoans():
        Observable<Loan[]> {

        return this.http.get<Loan[]>(

            `${environment.apiUrl}/loans`

        );

    }

    getLoanById(
        loanId: number
    ): Observable<Loan> {

        return this.http.get<Loan>(

            `${environment.apiUrl}/loans/${loanId}`

        );

    }

    applyLoan(
        request: LoanRequest
    ): Observable<Loan> {

        return this.http.post<Loan>(

            `${environment.apiUrl}/loans`,
            request

        );

    }

    getMyLoans():
Observable<Loan[]> {

  return this.http.get<Loan[]>(

    `${environment.apiUrl}/loans/me`

  );

}

updateLoanStatus(
  loanId: number,
  status: string
): Observable<Loan> {

  return this.http.put<Loan>(

    `${environment.apiUrl}/loans/${loanId}/status`,

    {},

    {
      params: {
        status
      }
    }

  );

}

}