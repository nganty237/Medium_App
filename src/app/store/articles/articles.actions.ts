 import { createActionGroup, props } from '@ngrx/store';
 import { Article } from '@app/core';

 export const ArticlesActions = createActionGroup({
   source: 'Articles List',
   events: {
     'Load Articles': props<{ page: number, author?: string, favorited?: string }>(),
     'Load Articles Success': props<{ articles: Article[], total: number }>(),
     'Load Articles Failure': props<{ error: string }>()
   }
 });