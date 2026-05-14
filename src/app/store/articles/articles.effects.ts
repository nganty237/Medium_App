import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap, of } from 'rxjs';
import { ArticlesService } from '../../core/services/articles.service';
import { ArticlesActions } from './articles.actions';

export const loadArticles$ = createEffect(
  (actions$ = inject(Actions), articlesService = inject(ArticlesService)) => {
    return actions$.pipe(
      ofType(ArticlesActions.loadArticles),
      switchMap(({ page, author, favorited }) => {
        const limit = 9;
        const offset = (page - 1) * limit;
        return articlesService.getArticles(limit, offset, author, favorited).pipe(
          map((response) => ArticlesActions.loadArticlesSuccess({
            articles: response.articles,
            total: response.articlesCount
          })),
          catchError((error) => of(ArticlesActions.loadArticlesFailure({ error: error.message })))
        );
      })
    );
  },
  { functional: true }
);
