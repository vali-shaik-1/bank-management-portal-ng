import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { environment } from '../../../environment';

import { LoginRequest } from '../../shared/models/auth/login-request.model';
import { ApiResponse } from '../../shared/models/api-response.model';
import { TokenService } from './token';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly http = inject(HttpClient);
  private readonly tokenService = inject(TokenService);

  login(request: LoginRequest): Observable<string> {

    return this.http
      .post<ApiResponse<string>>(
        `${environment.apiUrl}/auth/login`,
        request
      )
      .pipe(
        map(response => {
          this.tokenService.setToken(response.data);
          return response.data;
        })
      );
  }

  logout(): void {
    this.tokenService.removeToken();
  }

  isAuthenticated(): boolean {
    return this.tokenService.isLoggedIn();
  }

  
}