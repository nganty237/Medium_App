import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ArticlesState } from './articles.reducer';

export const selectArticlesState = createFeatureSelector<ArticlesState>('articles');

export const selectAllArticles = createSelector(
  selectArticlesState,
  (state) => state.items
);

export const selectArticlesTotal = createSelector(
  selectArticlesState,
  (state) => state.total
);

export const selectCurrentPage = createSelector(
  selectArticlesState,
  (state) => state.currentPage
);

export const selectArticlesLoading = createSelector(
  selectArticlesState,
  (state) => state.loading
);

export const selectArticlesError = createSelector(
  selectArticlesState,
  (state) => state.error
);
