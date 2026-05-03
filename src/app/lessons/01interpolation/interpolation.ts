import {Component, signal, WritableSignal} from '@angular/core';

@Component({
  selector: 'app-01interpolation',
  imports: [],
  templateUrl: './interpolation.html',
  styleUrl: './interpolation.css',
})
export class Interpolation {

  //SIGNALS

  currentInput= signal('');

  submittedValue = signal('');

  currentTime = signal(new Date().toLocaleTimeString());

  headingColor = signal('black');

  count = signal(0);

  addToCount(){ this.count.set(this.count() + 1);}

  getCurrentTime(){
    this.currentTime.set(new Date().toLocaleTimeString());

  }

  onInputChange(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.currentInput.set(value);
  }

  onSubmit() {
    this.submittedValue.set(this.currentInput());
  }

  buttonswitch = signal(true);

  buttonSwitcher(){
    if (this.buttonswitch() === false){

      this.buttonswitch.set(true);
    }
    else {
      this.buttonswitch.set(false);
    }

  }


}
