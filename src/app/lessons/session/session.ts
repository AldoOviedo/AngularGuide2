import { Component } from '@angular/core';
import {StatusBar} from './status-bar/status-bar';
import {LoginPanel} from './login-panel/login-panel';

@Component({
  selector: 'app-session',
  imports: [
    StatusBar,
    LoginPanel
  ],
  templateUrl: './session.html',
  styleUrl: './session.css',
})
export class Session {}
