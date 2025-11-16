import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
@Directive({
  selector: '[hasPermission]',
  standalone: false,
})
export class HasPermissionDirective {
  private permissions: string[] = [];

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private authService: AuthService
  ) {}

  @Input()
  set hasPermission(val: string[] | string) {
    this.permissions = Array.isArray(val) ? val : [val];
    this.updateView();
  }

  private updateView() {
    const has = this.authService.checkHasPermission(this.permissions);

    this.viewContainer.clear();

    if (has) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    }
  }
}
