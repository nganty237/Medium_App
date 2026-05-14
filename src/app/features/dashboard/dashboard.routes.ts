import { Routes } from '@angular/router';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: '',
    children: [
      { path: 'home',
        loadComponent: () => import('./pages/home/home').then(m => m.Home) },
      { path: 'favorites',
        loadComponent: () => import('./pages/profile/favorites').then(m => m.Favorites) },
      { path: 'my-articles',
        loadComponent: () => import('./pages/my-articles/my-articles').then(m => m.MyArticles) },
      { path: 'create',
        loadComponent: () => import('./pages/article-create/article-create').then(m => m.ArticleCreate) },
      { path: 'edit/:slug',
        loadComponent: () => import('./pages/article-edit/article-edit').then(m => m.ArticleEdit) },
      { path: 'article/:slug',
        loadComponent: () => import('../articles/pages/article-details/article-details').then(m => m.ArticleDetails) },
      { path: 'settings',
        loadComponent: () => import('./pages/settings/settings').then(m => m.Settings) },
    ]
  }
];
