import {
  ChangeDetectorRef,
  Component,
  OnInit,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { ActivatedRoute } from '@angular/router';


import { User }
from '../../../../shared/models/user.model';

import { LoadingSpinnerComponent }
from '../../../../shared/components/loading-spinner/loading-spinner';

import { BackButtonComponent }
from '../../../../shared/components/back-button/back-button';
import { UserService } from '../../services/services';

@Component({
  selector: 'app-user-details',
  standalone: true,
  imports: [
    CommonModule,
    LoadingSpinnerComponent,
    BackButtonComponent
  ],
  templateUrl: './user-details.html',
  styleUrl: './user-details.css'
})
export class UserDetailsComponent
implements OnInit {

  private readonly route =
    inject(ActivatedRoute);

  private readonly userService =
    inject(UserService);

  private readonly cdr =
    inject(ChangeDetectorRef);

  user: User | null = null;

  isLoading = true;

  ngOnInit(): void {

    const userId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.userService
      .getUserById(userId)
      .subscribe({

        next: data => {

          this.user = data;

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