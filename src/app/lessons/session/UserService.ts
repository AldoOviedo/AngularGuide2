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
  currentUser = signal<User | null>(this.loadFromStorage());
   login(name: string, role: 'admin' | 'customer'){
     const user: User = { name, role };
     this.currentUser.set(user);
     localStorage.setItem('currentUser', JSON.stringify(user));
   }

  logout() {
    this.currentUser.set(null);
    localStorage.removeItem('currentUser');
  }


  isLoggedIn() {
    return this.currentUser() !== null;
  }

  private loadFromStorage(): User | null {
    const raw = localStorage.getItem('currentUser');
    return raw ? JSON.parse(raw) : null;
  }

}
