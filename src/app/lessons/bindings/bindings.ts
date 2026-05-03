import {Component, signal} from '@angular/core';

@Component({
  selector: 'app-bindings',
  imports: [],
  templateUrl: './bindings.html',
  styleUrl: './bindings.css',
})
export class Bindings {

  // Demo 1 — [disabled] with empty-input check
  inputValue = signal('');

  onInputChange(event: Event) {
    this.inputValue.set((event.target as HTMLInputElement).value);
  }

  onSubmit() {
    alert(`You submitted: ${this.inputValue()}`);
  }

  // Demo 2 — [class.active] toggle
  isActive = signal(false);

  toggleActive() {
    this.isActive.set(!this.isActive());
  }

  // Demo 3 — multiple event types
  isHovered = signal(false);
  enterPressedValue = signal('');

  onEnterPressed(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.enterPressedValue.set(value);
  }
}
