import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType, OnInitEffects } from '@ngrx/effects';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth';
import { ModalService } from 'src/app/core/services/modal.service';
import { AuthActions } from './auth.actions';
import { catchError, map, exhaustMap, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import { Action } from '@ngrx/store';

@Injectable()
export class AuthEffects implements OnInitEffects {
  private actions$ = inject(Actions);
  private authService = inject(AuthService);
  private router = inject(Router);
  private modalService = inject(ModalService);

  ngrxOnInitEffects(): Action {
    return AuthActions.getUser();
  }

  register$ = createEffect(() => 
    this.actions$.pipe(
      ofType(AuthActions.register),
      exhaustMap((action) => 
        this.authService.register({username: action.username, email: action.email, password: action.password}).pipe(
          map((res) => AuthActions.loginSuccess({user:res.user})),
          catchError((err) => of(AuthActions.loginFailure({error: err.error?.message || 'erreur du register '})))
        )
      )
    )
  );
  // 1. Appel HTTP
  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      exhaustMap((action) =>
        this.authService.logIn({ email: action.email, password: action.password }).pipe(
          map((response) => AuthActions.loginSuccess({ user: response.user })),
          catchError((err) => of(AuthActions.loginFailure({ error: err.error?.message || 'Erreur de connexion' })))
        )
      )
    )
  );

  loginSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.loginSuccess),
      tap(() => {
        this.modalService.closeModal().then(() => {
          this.router.navigate(['/dashboard']);
        });
      })
    ),
    { dispatch: false }
  );

  getUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.getUser),
      exhaustMap(() => {
        if (this.authService.isAuthenticated()) {
          return this.authService.getCurrentUser().pipe(
            map((user) => AuthActions.getUserSuccess({ user })),
            catchError((err) => of(AuthActions.getUserFailure({ error: err.error?.message || 'Erreur lors de la récupération de l\'utilisateur' })))
          );
        }
        return of(AuthActions.getUserFailure({ error: 'Aucun token valide trouvé' }));
      })
    )
  );

  getUserFailure$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.getUserFailure),
      tap(({ error }) => {
        if (error !== 'Aucun token valide trouvé') {
          this.authService.logOut();
          this.router.navigate(['/']);
        }
      })
    ),
    { dispatch: false }
  );
}
