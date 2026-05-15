import {CanActivateFn, Router} from '@angular/router';
import {inject} from '@angular/core';
import {UserService} from '../session/UserService';

export const adminGuard: CanActivateFn = () => {
  const userService = inject(UserService);
  const router = inject(Router);

  if (userService.currentUser()?.role === 'admin'){
    return true;
  }

  return router.createUrlTree(['/lesson-10'], {queryParams: {denied: 'admin'}});
}
