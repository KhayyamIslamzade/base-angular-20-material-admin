import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ROLE_URLS } from 'src/app/core/constants/urls';
import { paramMaker } from 'src/app/core/utils/paramMaker';

@Injectable({ providedIn: 'root' })
export class RoleService {
  constructor(private http: HttpClient) {}

  get(id: string) {
    return this.http.get(ROLE_URLS.GET_URL(id));
  }
  getAll(params?: any) {
    return this.http.get(ROLE_URLS.GET_ALL_URL, {
      params: paramMaker(params),
    });
  }
  create(data: any) {
    return this.http.post(ROLE_URLS.CREATE_URL, data);
  }

  update(data: any) {
    return this.http.put(ROLE_URLS.UPDATE_URL, data);
  }
  delete(id: string) {
    return this.http.delete(ROLE_URLS.DELETE_URL(id));
  }
}
