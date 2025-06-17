import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs'; 
import { environment } from '../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    constructor(private http: HttpClient) {}
    private baseURL = environment.apiUrl;

  authLanding(objAuth:any): Observable<any> {
    
    return this.http.post(`${this.baseURL}/api/auth/landing`, objAuth);
  }

  authCaptcha(token:string): Observable<any> {
    
    return this.http.get(`${this.baseURL}/api/auth/captcha`, 
            {  
              params: new HttpParams().set('token', token)
            }
        );
  }

  refreshAuthToken(): Observable<any> {
    let authData   = JSON.parse(localStorage.getItem('authData') || '{}');
    let obj={
        accessToken: authData.accessToken,
        refreshToken: authData.refreshToken,
        type: 1
    }

    return this.http.post(`${this.baseURL}/api/auth/refresh-token`, obj);
  }

  createUser(obj: any): Observable<any> { 
    return this.http.post(`${this.baseURL}/api/user`, obj);
  }
}