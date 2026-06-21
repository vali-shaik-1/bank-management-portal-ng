import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../../environment';

import { Profile } from '../../../shared/models/profile.model';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  private readonly http = inject(HttpClient);

  getMyProfile(): Observable<Profile> {
    return this.http.get<Profile>(
      `${environment.apiUrl}/profiles/me`
    );
  }

  updateMyProfile(
    profile: Profile
  ): Observable<Profile> {
    return this.http.put<Profile>(
      `${environment.apiUrl}/profiles/me`,
      profile
    );
  }
}