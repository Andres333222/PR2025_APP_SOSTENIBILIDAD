import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpErrorResponse } from '@angular/common/http';
 
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, filter, finalize, map, switchMap, take } from 'rxjs/operators';
import { environment } from '../../../environments/environment'; 
import { AuthService } from '../../../services/auth.service';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {
  private refreshTokenInProgress = false;
  private refreshTokenSubject = new BehaviorSubject(null);
 
  constructor( private authService: AuthService )
  {}

  /**
   * Add auth header with jwt if user is logged in and request is to api url
   * @param request
   * @param next
   */
  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    ;
    return next.handle(this.addAuthToken(request)).pipe(

      catchError((requestError: HttpErrorResponse) => {
        
        if (requestError && requestError.status === 401) {
          if (this.refreshTokenInProgress) {
            
            return this.refreshTokenSubject.pipe( 
              map((request: any) => {
                return request;
              }),
              take(1),
              switchMap(() => next.handle(this.addAuthToken(request)))
            );
          } else {
            this.refreshTokenInProgress = true;
            this.refreshTokenSubject.next(null);

            return this.authService.refreshAuthToken().pipe(
              switchMap((token) => {

                localStorage.setItem('authData', JSON.stringify(token));

                this.refreshTokenSubject.next(token);
         
                return next.handle(this.addAuthToken(request));
              }),
              
              finalize(() => (this.refreshTokenInProgress = false))
            );
          }
        } else {
           
          return throwError(() => new Error(requestError.message));
        }
      })
    ); 
  }

  addAuthToken(request: HttpRequest<any>) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const authData = JSON.parse(localStorage.getItem('authData') || '{}');

    const isLoggedIn = currentUser && authData && authData.accessToken;

    const isApiUrl = request.url.startsWith(environment.apiUrl);
    if (isLoggedIn && isApiUrl) {
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${authData.accessToken}`
        }
      });
    }
    return request
  }
}
