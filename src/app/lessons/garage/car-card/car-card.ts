import {Component, input, output} from '@angular/core';
import {Car} from '../garage';

@Component({
  selector: 'app-car-card',
  imports: [],
  templateUrl: './car-card.html',
  styleUrl: './car-card.css',
})
export class CarCard {

  car = input.required<Car>();
  remove = output<number>();

  onRemoveClick(){
    this.remove.emit(this.car().id);
  }

}
