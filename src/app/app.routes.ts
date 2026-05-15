import { Routes } from '@angular/router';
import {Bindings} from './lessons/bindings/bindings';
import {ControlFlow} from './lessons/control-flow/control-flow';
import {TwoWayBinding} from './lessons/two-way-binding/two-way-binding';
import {Garage} from './lessons/garage/garage';
import {Session} from './lessons/session/session';
import {TwoWayComponent} from './lessons/two-way-component/two-way-component';
import {ReactiveForms} from './lessons/reactive-forms/reactive-forms';
import {CarsList} from './lessons/cars-list/cars-list';
import {CarDetail} from './lessons/car-detail/car-detail';
import {AdminArea} from './lessons/admin-area/admin-area';
import {adminGuard} from './lessons/admin-area/admin-guard';
import {CommentsList} from './lessons/comments-list/comments-list';
import {CarsSearch} from './lessons/cars-search/cars-search';
import {MockUsers} from './lessons/mock-users/mock-users';

export const routes: Routes = [
  {path: '', redirectTo: '/lesson-01', pathMatch: "full"},
  {
    path: 'lesson-01',
    loadComponent: () =>
      import('./lessons/01interpolation/interpolation').then(m => m.Interpolation)
  },
  { path: 'lesson-02', component: Bindings },
  {path: 'lesson-03', component: ControlFlow},
  {path: 'lesson-04', component: TwoWayBinding},
  {path: 'lesson-05', component: Garage},
  {path: 'lesson-06', component: Session},
  {path: 'lesson-07', component: TwoWayComponent},
  {path: 'lesson-08', component: ReactiveForms},
  {path: 'lesson-10', component: CarsList},
  {path: 'lesson-10/cars/:id', component: CarDetail},
  {path: 'lesson-10/admin', component: AdminArea, canActivate: [adminGuard]},
  {path: 'lesson-11', component: CommentsList},
  {path: 'lesson-12', component: CarsSearch},
  {path: 'mock-users', component: MockUsers}
];
