import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { getErrorMessage } from 'src/app/core/utils/getErrorMessage';
import { catchError, finalize, map, take, tap } from 'rxjs/operators';
import { EMPTY, throwError } from 'rxjs';
import { TokenService } from 'src/app/services/token.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: false,
})
export class LoginComponent implements OnInit {
  errorMessage: string | null = null;
  loading: boolean = false;
  myForm = new FormGroup({
    emailOrUsername: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    password: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
  });
  constructor(
    private authService: AuthService,
    private tokenService: TokenService,
    private router: Router
  ) {}

  ngOnInit(): void {}
  onSubmit() {
    if (!this.myForm.valid) {
      this.myForm.markAllAsTouched();
      return;
    }
    this.loading = true;

    const data = this.myForm.value;

    const { emailOrUsername, password } = data;
    this.authService
      .signIn(emailOrUsername!, password!)
      .pipe(
        take(1),
        tap((response) => {
          const token = response?.result?.token;
          const refreshToken = response?.result?.refreshToken;

          if (token) {
            this.tokenService.setToken(token);
            if (refreshToken) this.tokenService.setRefreshToken(refreshToken);

            this.router.navigate(['/panel']);
          }
        }),
        catchError((err) => {
          const msgs = getErrorMessage(err?.error);
          this.errorMessage = msgs?.[0]?.reason ?? 'Login failed';
          return EMPTY;
        }),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe();
  }
}
