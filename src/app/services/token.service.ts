import { Injectable } from '@angular/core';
import { IRefreshTokenDecoded } from '../core/interfaces/IRefreshTokenDecoded';
import { IToken } from '../core/interfaces/IToken';

@Injectable({ providedIn: 'root' })
export class TokenService {
  private tokenKey: string = 'auth_token';
  private refreshTokenKey: string = 'refresh_token';
  private refreshTokenExpireDateKey: string = 'refresh_token_expire_date';
  setToken(value: string) {
    var tokenDate = new Date();

    localStorage.setItem('last-token-request', tokenDate.getTime().toString());
    localStorage.setItem(this.tokenKey, value);
  }
  setRefreshToken(value: string) {
    localStorage.setItem(this.refreshTokenKey, value);
    const refreshTokenDecoded = this.getRefreshTokenDecoded();
    const date = refreshTokenDecoded?.expireDate;
    if (date) {
      const timeStamp = new Date(date).getTime();
      localStorage.setItem(this.refreshTokenExpireDateKey, timeStamp.toString());
    }
  }
  getToken() {
    var token = localStorage.getItem(this.tokenKey);
    if (!token) return '';
    return token;
  }
  getRefreshToken() {
    var token = localStorage.getItem(this.refreshTokenKey);

    if (!token) return '';
    return token;
  }
  removeToken() {
    localStorage.removeItem('last-token-request');
    localStorage.removeItem(this.tokenKey);
  }
  removeRefreshToken() {
    localStorage.removeItem(this.refreshTokenKey);
    localStorage.removeItem(this.refreshTokenExpireDateKey);
  }

  decodeToken(token: string): IToken | null {
    if (!token) return null;

    try {
      var base64Url = token.split('.')[1];
      var base64 = base64Url?.replace('-', '+').replace('_', '/');
      var obj = JSON.parse(atob(base64));

      return {
        aud: obj['aud'],
        exp: obj['exp'],
        name: obj['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'],
        nameIdentifier: obj['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'],
        iss: obj['iss'],
        jti: obj['jti'],
        permissions: JSON.parse(obj['permissions'] ?? '[]'),
      };
    } catch {
      return null;
    }
  }
  isTokenExpired(token: string) {
    if (!token) return true;

    try {
      const decoded: any = this.decodeToken(token);
      const exp = decoded.exp;

      if (!exp) return true;

      const now = Math.floor(Date.now() / 1000);
      return exp < now;
    } catch {
      return true;
    }
  }
  getRefreshTokenDecoded(): IRefreshTokenDecoded | null {
    const token = this.getRefreshToken();
    if (token) {
      const a = token.split('.');
      if (a.length < 0) return null;
      const base64Url = token.split('.')[1];
      const base64 = base64Url?.replace('-', '+').replace('_', '/');
      const obj = JSON.parse(atob(base64));
      return obj;
    }
    return null;
  }
  getRefreshTokenExpireDate() {
    return localStorage.getItem(this.refreshTokenExpireDateKey);
  }
}
