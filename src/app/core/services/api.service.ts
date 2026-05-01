import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

export interface ApiResponse<T> {
  data: T;
  message?: string;
  status: number;
  success: boolean;
}

export interface ApiError {
  message: string;
  status: number;
  error?: any;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = environment.apiUrl;
  private defaultHeaders = {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  };

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('auth_token');
    return new HttpHeaders({
      ...this.defaultHeaders,
      ...(token && { Authorization: `Bearer ${token}` })
    });
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    const apiError: ApiError = {
      message: error.error?.message || error.message || 'An unknown error occurred',
      status: error.status,
      error: error.error
    };

    return throwError(() => apiError);
  }

  get<T>(endpoint: string, params?: any): Observable<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    const options = {
      headers: this.getAuthHeaders(),
      params: params || {}
    };

    return this.http.get<ApiResponse<T>>(url, options).pipe(
      catchError(this.handleError.bind(this))
    );
  }

  post<T>(endpoint: string, data: any): Observable<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    const options = {
      headers: this.getAuthHeaders()
    };

    return this.http.post<ApiResponse<T>>(url, data, options).pipe(
      catchError(this.handleError.bind(this))
    );
  }

  put<T>(endpoint: string, data: any): Observable<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    const options = {
      headers: this.getAuthHeaders()
    };

    return this.http.put<ApiResponse<T>>(url, data, options).pipe(
      catchError(this.handleError.bind(this))
    );
  }

  delete<T>(endpoint: string): Observable<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    const options = {
      headers: this.getAuthHeaders()
    };

    return this.http.delete<ApiResponse<T>>(url, options).pipe(
      catchError(this.handleError.bind(this))
    );
  }

  patch<T>(endpoint: string, data: any): Observable<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    const options = {
      headers: this.getAuthHeaders()
    };

    return this.http.patch<ApiResponse<T>>(url, data, options).pipe(
      catchError(this.handleError.bind(this))
    );
  }

  upload<T>(endpoint: string, file: File, additionalData?: any): Observable<ApiResponse<T>> {
    const formData = new FormData();
    formData.append('file', file);

    if (additionalData) {
      Object.keys(additionalData).forEach(key => {
        formData.append(key, additionalData[key]);
      });
    }

    const url = `${this.baseUrl}${endpoint}`;
    const headers = this.getAuthHeaders().delete('Content-Type');

    return this.http.post<ApiResponse<T>>(url, formData, { headers }).pipe(
      catchError(this.handleError.bind(this))
    );
  }

  download(endpoint: string, filename?: string): Observable<Blob> {
    const url = `${this.baseUrl}${endpoint}`;
    const headers = this.getAuthHeaders();

    return this.http.get(url, {
      headers,
      responseType: 'blob'
    }).pipe(
      map(blob => {
        if (filename) {
          this.downloadFile(blob, filename);
        }
        return blob;
      }),
      catchError(this.handleError.bind(this))
    );
  }

  private downloadFile(blob: Blob, filename: string): void {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }

  isOnline(): boolean {
    return navigator.onLine;
  }

  checkServerHealth(): Observable<boolean> {
    return this.get('/health').pipe(
      map(response => response.success),
      catchError(() => of(false))
    );
  }
}
