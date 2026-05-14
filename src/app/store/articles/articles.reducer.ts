import { createReducer, on } from '@ngrx/store';
import { Article } from '../../core/models/article.model';
import { ArticlesActions } from './articles.actions';

export interface ArticlesState {
  items: Article[];
  total: number;
  currentPage: number;
  loading: boolean;
  error: string | null;
}

export const initialState: ArticlesState = {
  items: [],
  total: 0,
  currentPage: 1,
  loading: false,
  error: null,
};

export const articlesReducer = createReducer(
  initialState,
  on(ArticlesActions.loadArticles, (state, { page }) => ({
    ...state,
    currentPage: page,
    loading: true,
    error: null
  })),
  on(ArticlesActions.loadArticlesSuccess, (state, { articles, total }) => ({
    ...state,
    items: articles,
    total,
    loading: false
  })),
  on(ArticlesActions.loadArticlesFailure, (state, { error }) => ({
    ...state,
    error,
    loading: false
  }))
);
