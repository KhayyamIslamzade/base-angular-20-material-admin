import { Injectable } from '@angular/core';
import {
  CanActivate,
  CanActivateChild,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router,
  UrlTree,
} from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({ providedIn: 'root' })
export class PermissionGuard implements CanActivate, CanActivateChild {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree {
    return this.checkActivate(route, state);
  }

  canActivateChild(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree {
    return this.checkActivate(route, state);
  }

  private checkActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean | UrlTree {
    const permissions = route.data['permissions'] as string[] | string | undefined;

    if (!permissions) {
      return true;
    }

    const required = Array.isArray(permissions) ? permissions : [permissions];
    const hasAccess = this.authService.checkHasPermission(required);

    if (hasAccess) {
      return true;
    }

    return this.router.parseUrl('/');
  }
}
