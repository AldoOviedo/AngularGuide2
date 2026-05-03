import { Component, inject } from '@angular/core';
import { UserService } from '../UserService';

@Component({
  selector: 'app-status-bar',
  imports: [],
  templateUrl: './status-bar.html',
  styleUrl: './status-bar.css',
})
export class StatusBar {
  userService = inject(UserService);
}
