import { createReducer, on } from '@ngrx/store';
import { AuthActions } from './auth.actions';

export interface AuthState {
  user: any | null;
  error: string | null;
  isLoading: boolean;
}

export const initialState: AuthState = {
  user: null,
  error: null,
  isLoading: false,
};

export const authReducer = createReducer(
  initialState,

  on(AuthActions.login, (state) => ({
    ...state,
    isLoading: true,
    error: null
  })),

  on(AuthActions.register, (state) => ({
    ...state,
    isLoading:true,
    error:null
  })),

  on(AuthActions.loginSuccess, (state, { user }) => ({
    ...state,
    user,
    isLoading: false
  })),

  on(AuthActions.loginFailure, (state, { error }) => ({
    ...state,
    error,
    isLoading: false
  })),

  on(AuthActions.getUser, (state) => ({
    ...state,
    isLoading: true,
    error: null
  })),

  on(AuthActions.getUserSuccess, (state, { user }) => ({
    ...state,
    user,
    isLoading: false
  })),

  on(AuthActions.getUserFailure, (state, { error }) => ({
    ...state,
    user: null,
    error: error === 'Aucun token valide trouvé' ? null : error,
    isLoading: false
  })),

  on(AuthActions.logout, () => initialState)
);
