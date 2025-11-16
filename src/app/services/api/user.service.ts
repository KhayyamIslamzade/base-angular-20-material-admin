import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { USER_URLS } from 'src/app/core/constants/urls';
import { paramMaker } from 'src/app/core/utils/paramMaker';

@Injectable({ providedIn: 'root' })
export class UserService {
  constructor(private http: HttpClient) {}

  get(id: string) {
    return this.http.get(USER_URLS.GET_URL(id));
  }
  getAll(params?: any) {
    return this.http.get(USER_URLS.GET_ALL_URL, {
      params: paramMaker(params),
    });
  }
  create(data: any) {
    return this.http.post(USER_URLS.CREATE_URL, data);
  }

  update(data: any) {
    return this.http.put(USER_URLS.UPDATE_URL, data);
  }
  changPassword(id: string, oldPassword: string, password: string, confirmPassword: string) {
    console.log(
      '🚀 ~ UserService ~ changPassword ~ id: string, oldPassword: string, password: string, confirmPassword: string:',
      { id, oldPassword, password, confirmPassword }
    );
    return this.http.put(USER_URLS.CHANGE_PASSWORD_URl(id), {
      oldPassword,
      password,
      confirmPassword,
    });
  }
  delete(id: string) {
    return this.http.delete(USER_URLS.DELETE_URL(id));
  }
}
