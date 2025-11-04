import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PERMISSION_URLS } from 'src/app/core/constants/urls';
@Injectable({ providedIn: 'root' })
export class PermissionService {
  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get(PERMISSION_URLS.GET_PERMISSION_URL);
  }
  getAllDirective() {
    return this.http.get(PERMISSION_URLS.GET_DIRECTIVE_PERMISSION_URL);
  }
}
