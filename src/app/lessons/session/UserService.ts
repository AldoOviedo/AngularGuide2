import {Injectable, signal} from '@angular/core';

export interface User{
  name: string;
  role: 'admin' | 'customer';
}


@Injectable({
  providedIn: 'root',
})
export class UserService {


   //signal shared across components via service
   currentUser = signal<User | null>(null);

   login(name: string, role: 'admin' | 'customer'){
     this.currentUser.set({name, role})
   }

  logout() {
    this.currentUser.set(null);
  }

  isLoggedIn() {
    return this.currentUser() !== null;
  }


}
