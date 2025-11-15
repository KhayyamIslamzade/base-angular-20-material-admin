import { Component, EventEmitter, Inject, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { map, tap, finalize, catchError, throwError } from 'rxjs';
import { IFilteredDataResult } from 'src/app/core/interfaces/IFilteredDataResult';
import { IRole } from 'src/app/core/interfaces/IRole';
import { IUser } from 'src/app/core/interfaces/IUser';
import { RoleMapPipe } from 'src/app/core/pipes/map-pipes/role-map.pipe';
import { UserMapPipe } from 'src/app/core/pipes/map-pipes/user-map.pipe';
import { ModalMode } from 'src/app/core/types';
import {
  emailValidator,
  passwordMatchingValidatior,
  usernameValidator,
} from 'src/app/core/utils/validate';
import { RoleService } from 'src/app/services/api/role.service';
import { UserService } from 'src/app/services/api/user.service';
interface IModalData {
  userId: string | undefined;
  mode: ModalMode;
}
@Component({
  selector: 'app-user-dialog',
  standalone: false,
  templateUrl: './user-dialog.component.html',
  styleUrl: './user-dialog.component.scss',
})
export class UserDialogComponent {
  loading: boolean = false;
  roles: IRole[] = [];
  @Output() onSubmit = new EventEmitter<Object>();

  myForm = new FormGroup(
    {
      id: new FormControl<string | null>(null),
      userName: new FormControl<string | null>(null, [
        Validators.required,
        usernameValidator,
        Validators.minLength(5),
        Validators.maxLength(32),
      ]),
      email: new FormControl<string | null>(null, [Validators.required, emailValidator]),
      password: new FormControl(null, [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(100),
      ]),
      confirmPassword: new FormControl(null, [Validators.required]),
      roleIds: new FormControl<string[]>([]),
    },
    {
      validators: passwordMatchingValidatior,
    }
  );

  constructor(
    private userService: UserService,
    private roleService: RoleService,
    private userMapPipe: UserMapPipe,
    private roleMapPipe: RoleMapPipe,
    public dialogRef: MatDialogRef<UserDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: IModalData
  ) {}

  ngOnInit(): void {
    if (this.data.mode == 'update') {
      if (!this.data.userId) throw new Error('User id is required!');

      this.loading = true;
      this.getUser(this.data.userId).subscribe((data: IUser) => {
        const patchData = {
          id: data.id,
          email: data.email,
          userName: data.userName,
          roleIds: data.roles?.map((e) => e.id),
        };
        this.myForm.patchValue(patchData);
        this.fetchRoles()
          .pipe(
            finalize(() => {
              this.loading = false;
            })
          )
          .subscribe(() => {
            this.myForm.controls['id'].setValidators([Validators.required]);
            this.myForm.controls['userName'].disable();
            this.myForm.controls['email'].disable();
            this.myForm.controls['password'].disable();
            this.myForm.controls['confirmPassword'].disable();
          });
      });
    } else {
      this.loading = true;
      this.fetchRoles()
        .pipe(
          finalize(() => {
            this.loading = false;
          })
        )
        .subscribe();
    }
  }

  getUser(id: string) {
    return this.userService.get(id).pipe(
      map((response: any) => {
        const result = response.result;

        const data = this.userMapPipe.transform(result);
        return data;
      })
    );
  }
  fetchRoles() {
    return this.getRoles().pipe(
      tap((data) => {
        this.roles = data.items;
      }),
      finalize(() => {})
    );
  }
  getRoles() {
    return this.roleService
      .getAll({
        isAll: true,
      })
      .pipe(
        map((response: any) => {
          const result = response.result;
          const totalCount = result.totalCount;

          const data: IRole[] = result.items.map((c: any) => this.roleMapPipe.transform(c));

          return {
            totalCount: totalCount,
            items: data,
          } as IFilteredDataResult<IRole>;
        }),
        catchError((err) => {
          return throwError(() => err);
        }),
        finalize(() => {})
      );
  }
  _onSubmit() {
    console.log(this.myForm);
    if (this.myForm.invalid || this.loading) return;

    this.loading = true;
    const payload = this.myForm.getRawValue();

    const op$ =
      this.data.mode === 'create'
        ? this.userService.create(payload)
        : this.userService.update(payload);

    op$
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
