import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpContextToken,
  HttpContext,
} from '@angular/common/http';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { tap, catchError, switchMap, filter, take, finalize, map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { AuthService } from 'src/app/services/auth.service';
import { PopupService } from 'src/app/services/popup.service';
import { getErrorMessage } from 'src/app/core/utils/getErrorMessage';
import { TokenService } from './services/token.service';
import { TranslateService } from '@ngx-translate/core';
import { Router } from '@angular/router';

export const POPUP_ON_ERROR = new HttpContextToken<boolean>(() => false);
export function disablePopupOnError() {
  return new HttpContext().set(POPUP_ON_ERROR, true);
}

@Injectable()
export class APIInterceptor implements HttpInterceptor {
  private isRefreshing = false;
  private refreshTokenSubject: BehaviorSubject<any> = new BehaviorSubject<any>(null);

  constructor(
    private authService: AuthService,
    private popUpService: PopupService,
    private tokenService: TokenService,
    private translate: TranslateService,
    private router: Router
  ) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    console.log('Intercepting Requests 1');
    const token = this.tokenService.getToken();

    let newReq = this.generateRequest(req, token);

    return next.handle(newReq).pipe(
      catchError((error) => {
        console.log('🚀 ~ APIInterceptor ~ intercept ~ error:', error);
        const { params } = req;
        const status = error.status;

        const showToastError = () => {
          var messages = getErrorMessage(error.error);

          if (messages.length > 0) {
            const msg = messages[0];
            this.popUpService.error(msg.reason, msg.key);
          }
        };

        switch (status) {
          case 401: {
            console.log('401');
            return this.handle401Error(req, next);
          }
          case 0:
            if (error.status == 0) {
              this.popUpService.info(
                this.translate.instant('message.connectionError'),
                this.translate.instant('message.pleaseTryAgainLater')
              );
            }
            return throwError(() => error);
          default:
            const popUpOnError = req.context.get(POPUP_ON_ERROR);

            if (!popUpOnError) {
              showToastError();
            }
            return throwError(() => error);
        }
      })
    );
  }

  private handle401Error(request: HttpRequest<any>, next: HttpHandler) {
    if (!this.isRefreshing) {
      this.isRefreshing = true;
      console.log('🚀 ~ APIInterceptor ~ handle401Error ~ this.isRefreshing:', this.isRefreshing);
      this.refreshTokenSubject.next(null);

      const token = this.tokenService.getToken();
      if (token) {
        return this.authService.refreshToken().pipe(
          // Adapt this mapping to your actual response shape
          map((response: any) => {
            const token: string | undefined = response?.result?.token;
            if (!token) throw new Error('No token in refresh response.');
            return token;
          }),
          switchMap((newToken: any) => {
            this.tokenService.setToken?.(newToken);
            this.refreshTokenSubject.next(newToken);

            return next.handle(this.generateRequest(request, newToken));
          }),
          catchError((err) => {
            console.log('🚀 ~ APIInterceptor ~ handle401Error ~ err:', err);
            this.isRefreshing = false;
            this.authService.logout();

            this.router.navigate(['/panel/auth']);
            return throwError(() => err);
          }),
          finalize(() => {
            this.isRefreshing = false;
          })
        );
      } else {
        return throwError(() => new Error(this.translate.instant('message.tokenExpired')));
      }
    }
    return this.refreshTokenSubject.pipe(
      filter((token) => token !== null),
      take(1),
      switchMap((token) => {
        return next.handle(this.generateRequest(request, token));
      })
    );
  }

  private generateRequest(request: HttpRequest<any>, token: string) {
    var lang = localStorage.getItem('lang') as string;
    let url = request.url.replace(environment.apiUrl, '');

    let headers = request.headers.set('Accept-Language', lang);

    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }
    const req = request.clone({
      url: environment.apiUrl + url,
      headers: headers,
    });

    if (req.method === 'POST' || req.method === 'PUT') {
      // this.shiftDates(req.body);
    }

    return req;
  }
}
