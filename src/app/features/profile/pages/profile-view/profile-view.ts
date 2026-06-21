import {
  Component,
  OnInit,
  inject
} from '@angular/core';

import { ProfileService } from '../../services/profile';
import { Profile } from '../../../../shared/models/profile.model';

@Component({
  selector: 'app-profile-view',
  standalone: true,
  templateUrl: './profile-view.html',
  styleUrl: './profile-view.css'
})
export class ProfileViewComponent implements OnInit {

  private readonly profileService =
    inject(ProfileService);

  profile: Profile | null = null;

ngOnInit(): void {

  this.profileService
    .getMyProfile()
    .subscribe({
      next: data => {
        console.log('PROFILE', data);
        this.profile = data;
      },
      error: error => {
        console.error('PROFILE ERROR', error);
      }
    });

}
}