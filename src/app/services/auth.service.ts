import { map, switchMap, tap } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { HttpBackend, HttpClient, HttpHeaders } from '@angular/common/http';
import { ACCOUNT_URLS, USER_URLS } from 'src/app/core/constants/urls';
import { TokenService } from './token.service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { IUser } from '../core/interfaces/IUser';
import { UserMapPipe } from '../core/pipes/map-pipes/user-map.pipe';
import { disablePopupOnError } from '../APIInterceptor';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private httpWithoutInterceptor: HttpClient;
  constructor(
    private http: HttpClient,
    private handler: HttpBackend,
    private tokenService: TokenService,
    private userMapPipe: UserMapPipe
  ) {
    this.httpWithoutInterceptor = new HttpClient(this.handler);
  }
  reset() {}

  getAuthUser() {
    return this.http.get(ACCOUNT_URLS.ME_URL).pipe(
      map((userResponse: any) => {
        let user = this.userMapPipe.transform(userResponse.result);

        return user;
      })
    );
  }

  signIn(emailOrUsername: string, password: string): Observable<any> {
    const data = {
      emailOrUsername,
      password,
    };
    return this.http.post(ACCOUNT_URLS.SIGN_IN_URL, data, {
      context: disablePopupOnError(),
    });
  }
  updateInformation(data: Object) {
    return this.http.put(ACCOUNT_URLS.UPDATE_INFORMATION_URL, data);
  }
  confirmEmail(key: string) {
    return this.http.post(ACCOUNT_URLS.CONFIRM_EMAIL_URL, { t: key });
  }
  forgotPassword(email: string, code?: string, password?: string, confirmPassword?: string) {
    const data = { email, code, password, confirmPassword };

    return this.http.post(ACCOUNT_URLS.FORGOT_PASSWORD_URL, data, {
      context: disablePopupOnError(),
    });
  }

  register(
    email: string,
    userName: string,
    password: string,
    confirmPassword: string
  ): Observable<any> {
    const data = { email, userName, password, confirmPassword };
    return this.http.post(ACCOUNT_URLS.REGISTER_URL, data, {
      context: disablePopupOnError(),
    });
  }

  logout() {
    this.tokenService.removeToken();
    this.tokenService.removeRefreshToken();
    this.reset();
  }
  refreshToken() {
    let refreshToken = this.tokenService.getRefreshToken();
    let headers = new HttpHeaders().set('RefreshToken', refreshToken);

    return this.httpWithoutInterceptor.get(ACCOUNT_URLS.REFRESH_TOKEN_URL, {
      headers: headers,
    });
  }

  getAuthUserToken() {
    return 'Bearer ' + this.tokenService.getToken();
  }
  getAuthUserRefreshToken() {
    return this.tokenService.getRefreshToken();
  }
  isAdmin() {
    //TODO : Refactor
    const isAdmin = this.checkHasPermission(['admin']);
    return isAdmin;
  }

  getPermissions(): string[] {
    const token = this.tokenService.getToken();

    const decodedToken = this.tokenService.decodeToken(token);
    const userPermissions = decodedToken?.permissions.map((c) => c.toLowerCase());
    return userPermissions ?? [];
  }

  checkHasPermission(permissions: Array<string>) {
    permissions = permissions.map((c) => c.toLowerCase());
    const userPermissions = this.getPermissions();

    if (userPermissions && userPermissions.length > 0) {
      const isAdmin = userPermissions.includes('admin');

      const hasPermission =
        isAdmin || userPermissions.some((up) => permissions.includes(up.toLowerCase()));
      return hasPermission;
    }

    return false;
  }
  checkIsAuthenticated() {
    const token = this.tokenService.getToken();
    if (!token) return false;
    if (this.tokenService.isTokenExpired(token)) return false;

    return true;
  }

  isAuthenticated: boolean = false;

  changePassword(oldPassword: string, password: string, confirmPassword: string): Observable<any> {
    const data = {
      oldPassword,
      password,
      confirmPassword,
    };
    return this.http.put(ACCOUNT_URLS.CHANGE_PASSWORD_URL, data);
  }
}
