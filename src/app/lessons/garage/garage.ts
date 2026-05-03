import {Component, signal} from '@angular/core';
import {CarCard} from './car-card/car-card';
import {FormsModule} from '@angular/forms';

export interface Car {
  id: number;
  make: string;
  model: string;
  year: number;
  color: string
}


@Component({
  selector: 'app-garage',
  imports: [
    CarCard,
    FormsModule
  ],
  templateUrl: './garage.html',
  styleUrl: './garage.css',
})
export class Garage {

  cars = signal<Car[]>([
    { id: 1, make: 'Mazda', model: 'MX-5 Miata', year: 2017, color: 'Soul Red' },
    { id: 2, make: 'Toyota', model: 'GR86', year: 2023, color: 'Trueno Blue' },
    { id: 3, make: 'Honda', model: 'Civic Type R', year: 2024, color: 'Championship White' },
  ]);

  //ngModels form fields
  newMake = ''
  newModel = ''
  newYear= 2024;
  newColor = ''


  addCar() {
    if (!this.newMake || !this.newModel || !this.newColor) return;

    const newCar: Car = {
      id: Date.now(), // quick-and-dirty unique id
      make: this.newMake,
      model: this.newModel,
      year: this.newYear,
      color: this.newColor,
    };

    this.cars.update(cars => [...cars, newCar]);

    // Clear form
    this.newMake = '';
    this.newModel = '';
    this.newColor = '';
  }

  removeCar(id: number) {
    this.cars.update(cars => cars.filter(car => car.id !== id));
  }



}
