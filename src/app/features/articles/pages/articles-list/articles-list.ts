import { Component, OnInit, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { ArticleCard } from '../../../../shared/components/article-card/article-card';
import { ArticlesActions } from '../../../../store/articles/articles.actions';
import {
  selectAllArticles,
  selectArticlesTotal,
  selectArticlesLoading,
  selectCurrentPage,
  selectArticlesError,
} from '../../../../store/articles/articles.selectors';

@Component({
  selector: 'app-articles-list',
  standalone: true,
  imports: [CommonModule, ArticleCard],
  templateUrl: './articles-list.html',
})
export class ArticlesList implements OnInit {
  @Input() author?: string;
  @Input() favorited?: string;

  private readonly store = inject(Store);

  readonly articles = this.store.selectSignal(selectAllArticles);
  readonly total = this.store.selectSignal(selectArticlesTotal);
  readonly loading = this.store.selectSignal(selectArticlesLoading);
  readonly currentPage = this.store.selectSignal(selectCurrentPage);
  readonly error = this.store.selectSignal(selectArticlesError);

  readonly limit = 9;

  ngOnInit(): void {
    this.store.dispatch(
      ArticlesActions.loadArticles({ page: 1, author: this.author, favorited: this.favorited })
    );
  }

  onPageChange(page: number): void {
    this.store.dispatch(
      ArticlesActions.loadArticles({ page, author: this.author, favorited: this.favorited })
    );
  }

  /** Re-dispatche la requête courante (utile après un unfavorite sur la page Favorites). */
  reloadIfNeeded(): void {
    if (this.favorited) {
      this.store.dispatch(
        ArticlesActions.loadArticles({
          page: this.currentPage(),
          author: this.author,
          favorited: this.favorited,
        })
      );
    }
  }
}
