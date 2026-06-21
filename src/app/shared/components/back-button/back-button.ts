import {
  ChangeDetectionStrategy,
  Component,
  inject
} from '@angular/core';

import { Location } from '@angular/common';

@Component({
  selector: 'app-back-button',
  standalone: true,
  templateUrl: './back-button.html',
  styleUrl: './back-button.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BackButtonComponent {

  private readonly location = inject(Location);

  protected goBack(): void {
    this.location.back();
  }

}