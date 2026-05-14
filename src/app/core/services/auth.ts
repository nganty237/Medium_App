import { HttpClient } from '@angular/common/http';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap,map } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private baseUrl = "http://localhost:3000/api"
  private tokenKey = 'jwt'
  private http = inject(HttpClient)
  private router = inject(Router)
  private platfomId = inject(PLATFORM_ID)

  private isAuthSubjet$ = new BehaviorSubject<boolean>(this.hasValidedToken())
  isAuth$ = this.isAuthSubjet$.asObservable()

  logIn(credentials:{email:string, password:string}):Observable<any>{
    return this.http.post<{user:{token:string}}>(`${this.baseUrl}/users/login`,{user:credentials}).pipe(
      tap((response) => {
        this.seToken(response.user.token)
        this.isAuthSubjet$.next(true)
      }),
    )
  }

  register(credentials:{username:string, email:string, password:string}): Observable<any>{
    return this.http.post<{user:{token:string}}>(`${this.baseUrl}/users`, {user:credentials}).pipe(
      tap((respons) => {
        this.seToken(respons.user.token)
        this.isAuthSubjet$.next(true)
      })
    )

  }

  getCurrentUser(): Observable<any> {
    return this.http.get<{user: any}>(`${this.baseUrl}/user`).pipe(
      map(response => response.user)
    );
  }

  logOut():void{
    if(!isPlatformBrowser(this.platfomId)){
      return
    }
    localStorage.removeItem(this.tokenKey)
    this.isAuthSubjet$.next(false)
    this.router.navigate(['/', { outlets: { modal: null } }])
  }

  isAuthenticated():boolean{
    return this.hasValidedToken()
  }

  private hasValidedToken():boolean{
    const token = this.geToken()
    if(!token){
      return false
    }
    try {
      const parts = token.split('.');
      if (parts.length !== 3) return true; // Pas un JWT standard, mais on laisse passer s'il existe
      
      const payload = JSON.parse(atob(parts[1]));
      // Si pas d'expiration définie, on considère le token comme valide s'il existe
      if (!payload.exp) return true;
      
      return payload.exp > Math.floor(Date.now() / 1000);
    } catch (error) {
      return !!token; // En cas d'erreur de parsing, on se fie à l'existence du token
    }
  }

  private seToken(token:string):void{
    if(!isPlatformBrowser(this.platfomId)){
      return
    }
    localStorage.setItem(this.tokenKey, token)
  }

  geToken():string | null{
    if(!isPlatformBrowser(this.platfomId)){
      return null
    }
    return localStorage.getItem(this.tokenKey)
  }
}
