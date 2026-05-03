import {Component, inject, signal} from '@angular/core';
import {RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {UserService} from './lessons/session/UserService';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('AngualrGuides');
  userService = inject(UserService);

  navOpen = signal(true);

  toggleNav() {
    this.navOpen.update(open => !open);
  }
}
