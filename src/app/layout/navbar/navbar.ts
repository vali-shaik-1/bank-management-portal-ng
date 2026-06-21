import {
  Component,
  inject,
  OnInit
} from '@angular/core';

import { Router } from '@angular/router';

import { JwtService } from '../../core/authentication/jwt';
import { TokenService } from '../../core/authentication/token';
import { AuthService } from '../../core/authentication/auth';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent implements OnInit {

  private readonly tokenService = inject(TokenService);
  private readonly jwtService = inject(JwtService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  email = '';

  role = '';

  ngOnInit(): void {

    const token = this.tokenService.getToken();

    if (!token) {
      return;
    }

    this.email =
      this.jwtService.getEmail(token);

    this.role =
      this.jwtService.getPrimaryRole(token);

  }

  logout(): void {

    this.authService.logout();

    this.router.navigate(['/login']);

  }

}