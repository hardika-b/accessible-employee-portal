import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'employee' | 'manager' | 'admin';
  department: string;
  employeeId: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  expiresIn: number;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  private tokenKey = 'auth_token';

  currentUser$ = this.currentUserSubject.asObservable();
  isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor() {
    this.checkAuthStatus();
  }

  private checkAuthStatus(): void {
    const token = this.getToken();
    if (token) {
      const user = this.getUserFromToken(token);
      if (user) {
        this.currentUserSubject.next(user);
        this.isAuthenticatedSubject.next(true);
      } else {
        this.clearAuth();
      }
    }
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return of(this.mockAuthResponse(email)).pipe(
      delay(1000),
      map(response => {
        this.setAuth(response);
        return response;
      })
    );
  }

  logout(): void {
    this.clearAuth();
  }

  private setAuth(response: AuthResponse): void {
    localStorage.setItem(this.tokenKey, response.token);
    this.currentUserSubject.next(response.user);
    this.isAuthenticatedSubject.next(true);
  }

  private clearAuth(): void {
    localStorage.removeItem(this.tokenKey);
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
  }

  private getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  private getUserFromToken(token: string): User | null {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.user || null;
    } catch {
      return null;
    }
  }

  private mockAuthResponse(email: string): AuthResponse {
    const user: User = {
      id: '1',
      name: 'John Doe',
      email: email,
      role: 'employee',
      department: 'Engineering',
      employeeId: 'EMP001'
    };

    const token = btoa(JSON.stringify({ user, exp: Date.now() + 3600000 }));

    return {
      user,
      token,
      expiresIn: 3600
    };
  }

  hasRole(role: string): boolean {
    const currentUser = this.currentUserSubject.value;
    return currentUser?.role === role;
  }

  canAccessFeature(feature: string): boolean {
    const currentUser = this.currentUserSubject.value;
    if (!currentUser) return false;

    const permissions = {
      admin: ['dashboard', 'profile', 'leave', 'manage_users'],
      manager: ['dashboard', 'profile', 'leave', 'team_leave'],
      employee: ['dashboard', 'profile', 'leave']
    };

    return permissions[currentUser.role]?.includes(feature) || false;
  }

  refreshToken(): Observable<AuthResponse> {
    const currentUser = this.currentUserSubject.value;
    if (!currentUser) {
      return of({} as AuthResponse);
    }

    return of(this.mockAuthResponse(currentUser.email)).pipe(
      delay(500),
      map(response => {
        this.setAuth(response);
        return response;
      })
    );
  }
}
