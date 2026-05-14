import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AuthState } from './auth.reducer';

export const selectAuthState = createFeatureSelector<AuthState>('auth');

export const selectAuthError = createSelector(
  selectAuthState,
  (state) => state.error
);

export const selectAuthIsLoading = createSelector(
  selectAuthState,
  (state) => state.isLoading
);
