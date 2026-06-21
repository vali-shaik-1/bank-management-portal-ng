import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
import { JwtPayload } from '../../shared/models/auth/jwt-payload.model';

@Injectable({
  providedIn: 'root'
})
export class JwtService {

  decodeToken(token: string): JwtPayload {
    return jwtDecode<JwtPayload>(token);
  }

  getRoles(token: string): string[] {
    return this.decodeToken(token).roles;
  }

  getEmail(token: string): string {
    return this.decodeToken(token).sub;
  }

  isTokenExpired(token: string): boolean {
    return this.decodeToken(token).exp * 1000 < Date.now();
  }

  getPrimaryRole(token: string): string {

  const roles = this.getRoles(token);

  return roles.length ? roles[0] : '';
}
}