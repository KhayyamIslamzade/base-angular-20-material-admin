import {
  CanActivate,
  Router,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  CanActivateChild,
} from '@angular/router';
import { Injectable } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { Location } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class AuthRedirectGuard implements CanActivate, CanActivateChild {
  constructor(
    private authService: AuthService,
    private router: Router,
    private location: Location
  ) {}

  canActivateChild(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.checkActivate(route, state);
  }
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.checkActivate(route, state);
  }
  checkActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    var isAuthenticated = this.authService.checkIsAuthenticated();
    console.log('🚀 ~ AuthRedirectGuard ~ checkActivate ~ isAuthenticated:', isAuthenticated);
    if (isAuthenticated) {
      this.router.navigate(['/panel']);
      return false;
    } else {
      return true;
    }
  }
}
