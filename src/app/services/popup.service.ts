import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';

@Injectable({ providedIn: 'root' })
export class PopupService {
  constructor(private toastr: ToastrService, private translate: TranslateService) {}
  warning(msg: string, title: string) {
    this.toastr.warning(msg, title);
  }
  info(msg: string, title: string) {
    this.toastr.info(msg, title);
  }
  success(msg: string = '', title: string = this.translate.instant('message.successOperation')) {
    this.toastr.success(msg, title);
  }
  error(msg: string = '', title: string = this.translate.instant('message.failedOperation')) {
    this.toastr.error(msg, title);
  }

  created() {
    const title = this.translate.instant('message.successOperation');
    const message = this.translate.instant('message.successfullyCreated');
    this.success(message, title);
  }
  uploaded() {
    const title = this.translate.instant('message.successOperation');
    const message = this.translate.instant('message.successfullyUploaded');
    this.success(message, title);
  }
  updated() {
    const title = this.translate.instant('message.successOperation');
    const message = this.translate.instant('message.successfullyUpdated');
    this.success(message, title);
  }
  deleted() {
    const title = this.translate.instant('message.successOperation');
    const message = this.translate.instant('message.successfullyDeleted');
    this.success(message, title);
  }

  areYouSureAlert(callback: Function = () => {}) {
    Swal.fire({
      title: this.translate.instant('toastr.title'),
      text: this.translate.instant('toastr.message'),
      showCancelButton: true,
      confirmButtonText: this.translate.instant('toastr.confirmBtnText'),
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: this.translate.instant('toastr.cancelBtnText'),
    }).then((result) => {
      callback(result);
    });
  }

  idleAlert(
    confirmButtonText: string,
    timeout: number,
    onOpenCallback: Function,
    resultCallback: Function
  ) {
    Swal.fire({
      html: `<span></span>`,
      timer: timeout,
      timerProgressBar: true,
      confirmButtonText: confirmButtonText,
      allowOutsideClick: false,
      didOpen: () => {
        onOpenCallback(Swal);
      },
    }).then((result) => {
      resultCallback(result, Swal);
    });
  }
}
