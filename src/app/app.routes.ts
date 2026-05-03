import { Routes } from '@angular/router';
import {Bindings} from './lessons/bindings/bindings';
import {ControlFlow} from './lessons/control-flow/control-flow';
import {TwoWayBinding} from './lessons/two-way-binding/two-way-binding';
import {Garage} from './lessons/garage/garage';
import {Session} from './lessons/session/session';
import {TwoWayComponent} from './lessons/two-way-component/two-way-component';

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
  {path: 'lesson-07', component: TwoWayComponent}
];
