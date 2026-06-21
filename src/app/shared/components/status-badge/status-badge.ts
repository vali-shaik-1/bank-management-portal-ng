import {
  ChangeDetectionStrategy,
  Component,
  input
} from '@angular/core';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  templateUrl: './status-badge.html',
  styleUrl: './status-badge.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatusBadgeComponent {

  readonly status = input.required<string>();

  protected getBadgeClass(): string {

    switch (this.status().toUpperCase()) {

      case 'ACTIVE':
      case 'SUCCESS':
      case 'APPROVED':
        return 'text-bg-success';

      case 'PENDING':
        return 'text-bg-warning';

      case 'FAILED':
      case 'REJECTED':
      case 'BLOCKED':
      case 'CLOSED':
        return 'text-bg-danger';

      default:
        return 'text-bg-secondary';

    }

  }

}