import { Component, EventEmitter, Inject, inject, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { finalize, map, tap } from 'rxjs';
import { IPermission } from 'src/app/core/interfaces/IPermission';
import { roleMapPipe } from 'src/app/core/pipes/map-pipes/role-map.pipe';
import { ModalMode } from 'src/app/core/types';
import { RoleService } from 'src/app/services/api/role.service';

interface IModalData {
  roleId: string | undefined;
  mode: ModalMode;
}

@Component({
  selector: 'app-role-dialog',
  standalone: false,
  templateUrl: './role-dialog.component.html',
  styleUrl: './role-dialog.component.scss',
})
export class RoleDialogComponent implements OnInit {
  loading: boolean = false;
  @Output() onSubmit = new EventEmitter<Object>();
  myForm: FormGroup = new FormGroup({
    id: new FormControl<string | null>(null),
    name: new FormControl<string | null>(null, [Validators.required, Validators.maxLength(64)]),
    description: new FormControl<string | null>(null, [Validators.maxLength(256)]),
    permissionKeywords: new FormControl<string[]>([]),
  });

  constructor(
    private roleService: RoleService,
    private roleMapPipe: roleMapPipe,
    public dialogRef: MatDialogRef<RoleDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: IModalData
  ) {}

  ngOnInit(): void {
    if (this.data.mode == 'update') {
      if (!this.data.roleId) throw new Error('Role id is required!');

      this.getRole(this.data.roleId).subscribe((data: any) => {
        this.myForm.patchValue(data);
      });
      this.myForm.controls['id'].setValidators([Validators.required]);
    }
  }

  getRole(id: string) {
    return this.roleService.get(id).pipe(
      map((response: any) => {
        const result = response.result;

        const data = this.roleMapPipe.transform(result);
        return data;
      })
    );
  }
  onPermissionChange(item: IPermission[]) {
    console.log(item);
    const permissionIds = item.map((e) => e.keyword);
    this.myForm.controls['permissionKeywords'].setValue(permissionIds);
  }
  _onSubmit() {
    if (this.myForm.invalid || this.loading) return;

    this.loading = true;
    const payload = this.myForm.getRawValue(); // safer than .value if you use disabled controls

    const op$ =
      this.data.mode === 'create'
        ? this.roleService.create(payload)
        : this.roleService.update(payload);

    op$
      .pipe(
        tap((response) => this.onSubmit.emit(response)),
        finalize(() => (this.loading = false))
      )
      .subscribe({
        error: (err) => {
          // optional: surface the error to the UI / logger
          // this.errorMessage = extractMessage(err);
          console.error('Save failed', err);
        },
      });
  }

  close(): void {
    this.dialogRef.close();
  }
}
