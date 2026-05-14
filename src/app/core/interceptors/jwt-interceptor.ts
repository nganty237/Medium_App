import { HttpInterceptorFn } from '@angular/common/http';
import { AuthService } from '../services/auth';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {

  const  auth = inject(AuthService)
  const token = auth.geToken()

  const authReq = token ? req.clone({setHeaders:{Authorization:`Bearer ${token}`}}) : req
  return next(authReq).pipe(
    catchError((err) => {
      if(err.status === 401 || err.status ===403){
        auth.logOut()
      }
      return throwError(() => err)
    })
  );
};
