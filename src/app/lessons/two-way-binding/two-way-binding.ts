import {Component, model, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-two-way-binding',
  imports: [
    FormsModule
  ],
  templateUrl: './two-way-binding.html',
  styleUrl: './two-way-binding.css',
})
export class TwoWayBinding {

  //Demo 1 Manual two-way binding review from lesson 1
  manualValue= signal('');

  onManualInput(event: Event){
    this.manualValue.set((event.target as HTMLInputElement).value);
  }

  // Demo 2 [(ngModel)] with a plain class property
  ngModelValue = '';

  // Demo 3 model() signal - modern signal aware two-way binding.
  signalModelValue = model('');
}
