import { Injectable, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../../environment';

import { User }
from '../../../shared/models/user.model';
import { UserRequest } from '../../../shared/models/user-request.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private readonly http =
    inject(HttpClient);

  getUsers(): Observable<User[]> {

    return this.http.get<User[]>(

      `${environment.apiUrl}/users`

    );

  }

  getUserById(
    userId: number
  ): Observable<User> {

    return this.http.get<User>(

      `${environment.apiUrl}/users/id/${userId}`

    );

  }


  createUser(
  request: UserRequest
) {

  return this.http.post(

    `${environment.apiUrl}/users`,

    request

  );

}

getCurrentUser() {

  return this.http.get<User>(

    `${environment.apiUrl}/users/me`

  );

}

}