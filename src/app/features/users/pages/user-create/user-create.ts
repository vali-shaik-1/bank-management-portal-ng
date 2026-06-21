import {
  ChangeDetectorRef,
  Component,
  inject
} from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Router } from '@angular/router';


import { BackButtonComponent }
from '../../../../shared/components/back-button/back-button';
import { UserService } from '../../services/services';

@Component({
  selector: 'app-user-create',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    BackButtonComponent
  ],
  templateUrl: './user-create.html',
  styleUrl: './user-create.css'
})
export class UserCreateComponent {

  private readonly fb =
    inject(FormBuilder);

  private readonly router =
    inject(Router);

  private readonly userService =
    inject(UserService);

  private readonly cdr =
    inject(ChangeDetectorRef);

  isSubmitting = false;

  readonly userForm =
    this.fb.nonNullable.group({

      firstName: [
        '',
        Validators.required
      ],

      lastName: [
        '',
        Validators.required
      ],

      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      password: [
        '',
        [
          Validators.required,
          Validators.minLength(8)
        ]
      ]

    });

  onSubmit(): void {

    if (
      this.userForm.invalid
    ) {

      this.userForm.markAllAsTouched();

      return;

    }

    this.isSubmitting = true;

    this.userService
      .createUser(

        this.userForm.getRawValue()

      )
      .subscribe({

        next: () => {

          alert(
            'User created successfully'
          );

          this.router.navigate([
            '/users'
          ]);

        },

        error: error => {

          console.error(error);

          this.isSubmitting = false;

          this.cdr.detectChanges();

        }

      });

  }

}