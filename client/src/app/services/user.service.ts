import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../env/env';
import { User, UserToLogin } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly apiUrl = `${environment.apiUrl}/users`;

  constructor(private http: HttpClient) {}

  login(credentials: UserToLogin): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/login`, credentials);
  }
}
