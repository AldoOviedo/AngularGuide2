import {Component, signal} from '@angular/core';
import {CounterControl} from './counter-control/counter-control';

@Component({
  selector: 'app-two-way-component',
  imports: [
    CounterControl
  ],
  templateUrl: './two-way-component.html',
  styleUrl: './two-way-component.css',
})
export class TwoWayComponent {

  parentCount = signal(0);

  resetCount(){
    this.parentCount.set(0);
  }

  doubleCount(){
    this.parentCount.update(n => 2 * n);
  }

}
