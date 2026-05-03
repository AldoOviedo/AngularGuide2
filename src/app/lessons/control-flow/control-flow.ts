import {Component, signal} from '@angular/core';

@Component({
  selector: 'app-control-flow',
  imports: [],
  templateUrl: './control-flow.html',
  styleUrl: './control-flow.css',
})
export class ControlFlow {

  //Toggling a message on an off in html via its property
  showMessage = signal(true);

  toggleMessage() {
    this.showMessage.set(!this.showMessage());
  }

  //Demo 2


  ifLoggedIn = signal(false);
  userName = signal('')

  login() {
    this.ifLoggedIn.set(true);
    this.userName.set('Aldo');
  }
  logout(){
    this.ifLoggedIn.set(false)
    this.userName.set('');
  }

  // Demo 3 — @for over a list of cars
  cars = signal([
    { id: 1, make: 'Mazda', model: 'MX-5 Miata', year: 2017, color: 'Soul Red' },
    { id: 2, make: 'Toyota', model: 'GR86', year: 2023, color: 'Trueno Blue' },
    { id: 3, make: 'Honda', model: 'Civic Type R', year: 2024, color: 'Championship White' },
    { id: 4, make: 'Subaru', model: 'BRZ', year: 2022, color: 'WR Blue Pearl' },
  ]);

  removeCar(id: number) {
    this.cars.set(this.cars().filter(car => car.id !== id));
  }

  removeOldCars(){
    this.cars.set(this.cars().filter( car => car.year > 2020))
  }


}
