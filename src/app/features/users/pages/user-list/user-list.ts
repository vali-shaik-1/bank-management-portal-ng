import {
  ChangeDetectorRef,
  Component,
  OnInit,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { RouterLink } from '@angular/router';


import { User }
from '../../../../shared/models/user.model';

import { LoadingSpinnerComponent }
from '../../../../shared/components/loading-spinner/loading-spinner';

import { PageHeaderComponent }
from '../../../../shared/components/page-header/page-header';
import { UserService } from '../../services/services';
import { BackButtonComponent } from "../../../../shared/components/back-button/back-button";

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    LoadingSpinnerComponent,
    PageHeaderComponent,
    BackButtonComponent
],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserListComponent
implements OnInit {

  private readonly userService =
    inject(UserService);

  private readonly cdr =
    inject(ChangeDetectorRef);

  users: User[] = [];

  isLoading = true;

  ngOnInit(): void {

    this.userService
      .getUsers()
      .subscribe({

        next: data => {

          this.users = data;

          this.isLoading = false;

          this.cdr.detectChanges();

        },

        error: error => {

          console.error(error);

          this.isLoading = false;

          this.cdr.detectChanges();

        }

      });

  }

}