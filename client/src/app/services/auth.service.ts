import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';

import { User, UserToLogin } from '../models/user.model';
import { UserService } from './user.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly storageKey = 'currentUser';
  private readonly currentUserSubject = new BehaviorSubject<User | null>(this.loadCurrentUser());

  readonly currentUser$ = this.currentUserSubject.asObservable();

  constructor(private userService: UserService) {}

  login(credentials: UserToLogin): Observable<User> {
    return this.userService.login(credentials).pipe(
      tap(user => this.setCurrentUser(user))
    );
  }

  logout(): void {
    this.currentUserSubject.next(null);

    if (this.isBrowser()) {
      sessionStorage.removeItem(this.storageKey);
    }
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isLoggedIn(): boolean {
    return this.getCurrentUser() !== null;
  }

  private setCurrentUser(user: User): void {
    this.currentUserSubject.next(user);

    if (this.isBrowser()) {
      sessionStorage.setItem(this.storageKey, JSON.stringify(user));
    }
  }

  private loadCurrentUser(): User | null {
    if (!this.isBrowser()) {
      return null;
    }

    const savedUser = sessionStorage.getItem(this.storageKey);

    if (!savedUser) {
      return null;
    }

    try {
      return JSON.parse(savedUser) as User;
    } catch {
      sessionStorage.removeItem(this.storageKey);
      return null;
    }
  }

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof sessionStorage !== 'undefined';
  }
}
