import {Component, model} from '@angular/core';

@Component({
  selector: 'app-counter-control',
  imports: [],
  templateUrl: './counter-control.html',
  styleUrl: './counter-control.css',
})
export class CounterControl {
  childCount = model.required<number>();

  increment() {
    this.childCount.update(v => v + 1);
  }

  decrement() {
    this.childCount.update(v => v - 1);
  }

}
