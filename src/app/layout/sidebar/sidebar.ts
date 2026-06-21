import { Component, OnInit, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { MENU_ITEMS } from '../../core/constants/menu.constants';
import { MenuItem } from '../../shared/models/menu-item.model';

import { JwtService } from '../../core/authentication/jwt';
import { TokenService } from '../../core/authentication/token';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class SidebarComponent implements OnInit {

  private readonly tokenService = inject(TokenService);
  private readonly jwtService = inject(JwtService);

  menuItems: MenuItem[] = [];

  ngOnInit(): void {

    const token = this.tokenService.getToken();

    if (!token) {
      return;
    }

    const userRoles =
      this.jwtService.getRoles(token);

    this.menuItems = MENU_ITEMS.filter(item =>
      item.roles.some(role =>
        userRoles.includes(role)
      )
    );
  }
}