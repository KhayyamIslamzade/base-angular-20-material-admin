import { Component, EventEmitter, Inject, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { tap, finalize } from 'rxjs';
import { UserMapPipe } from 'src/app/core/pipes/map-pipes/user-map.pipe';
import {
  usernameValidator,
  emailValidator,
  passwordMatchingValidatior,
} from 'src/app/core/utils/validate';
import { UserService } from 'src/app/services/api/user.service';
import { UserDialogComponent } from '../user-dialog/user-dialog.component';

interface IModalData {
  userId: string | undefined;
}

@Component({
  selector: 'app-change-password-dialog',
  standalone: false,
  templateUrl: './change-password-dialog.component.html',
  styleUrl: './change-password-dialog.component.scss',
})
export class ChangePasswordDialogComponent {
  loading: boolean = false;
  @Output() onSubmit = new EventEmitter<Object>();
  myForm = new FormGroup(
    {
      id: new FormControl<string>(''),
      oldPassword: new FormControl<string | null>(null, [Validators.required]),
      password: new FormControl<string | null>(null, [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(100),
      ]),
      confirmPassword: new FormControl<string | null>(null, [Validators.required]),
    },
    {
      validators: passwordMatchingValidatior,
    }
  );

  constructor(
    private userService: UserService,
    private userMapPipe: UserMapPipe,
    public dialogRef: MatDialogRef<UserDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: IModalData
  ) {
    if (!this.data.userId) throw new Error('User id is required!');
    this.myForm.patchValue({ id: this.data.userId });
  }

  _onSubmit() {
    if (this.myForm.invalid || this.loading) return;

    this.loading = true;
    const payload = this.myForm.getRawValue();
    this.userService
      .changPassword(payload.id!, payload.oldPassword!, payload.password!, payload.confirmPassword!)
      .pipe(
        tap((response) => this.onSubmit.emit(response)),
        finalize(() => (this.loading = false))
      )
      .subscribe({
        error: (err) => {
          console.error('User request failed', err);
        },
      });
  }

  close(): void {
    this.dialogRef.close();
  }
}
