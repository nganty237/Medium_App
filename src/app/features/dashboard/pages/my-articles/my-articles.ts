import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { ArticlesList } from '../../../articles/pages/articles-list/articles-list';
import { selectAuthState } from 'src/app/store/auth/auth.selectors';

@Component({
  selector: 'app-my-articles',
  standalone: true,
  imports: [CommonModule, RouterLink, ArticlesList],
  templateUrl: './my-articles.html',
  styles: ``,
})
export class MyArticles {
  private store = inject(Store);
  authState = this.store.selectSignal(selectAuthState);
}

