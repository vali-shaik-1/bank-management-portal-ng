import { inject, Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../../environment';

import { Beneficiary }
    from '../../../shared/models/beneficiary.model';

import { CreateBeneficiaryRequest }
    from '../../../shared/models/create-beneficiary-request.model';

@Injectable({
    providedIn: 'root'
})
export class BeneficiaryService {

    private readonly http =
        inject(HttpClient);

    getBeneficiariesByUserId(
        userId: number
    ): Observable<Beneficiary[]> {

        return this.http.get<Beneficiary[]>(

            `${environment.apiUrl}/beneficiaries/user/${userId}`

        );

    }

    createBeneficiary(
        request: CreateBeneficiaryRequest
    ): Observable<Beneficiary> {

        return this.http.post<Beneficiary>(

            `${environment.apiUrl}/beneficiaries`,
            request

        );

    }

    getMyBeneficiaries():
        Observable<Beneficiary[]> {

        return this.http.get<Beneficiary[]>(

            `${environment.apiUrl}/beneficiaries/me`

        );

    }

    deleteBeneficiary(
        beneficiaryId: number
    ): Observable<void> {

        return this.http.delete<void>(

            `${environment.apiUrl}/beneficiaries/${beneficiaryId}`

        );

    }

}