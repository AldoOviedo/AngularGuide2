import {Component, inject} from '@angular/core';
import {UserService} from '../UserService';

@Component({
  selector: 'app-login-panel',
  imports: [],
  templateUrl: './login-panel.html',
  styleUrl: './login-panel.css',
})
export class LoginPanel {
  userService = inject(UserService);
}
