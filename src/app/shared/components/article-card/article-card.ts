import { Component, Input, inject, signal, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { Article, ArticlesService } from '@app/core';
import { Store } from '@ngrx/store';
import { selectAuthState } from 'src/app/store/auth/auth.selectors';
import { LucideHeart, LucidePen, LucideTrash2, LucideMessageCircleMore, LucideMoreHorizontal } from '@lucide/angular';

@Component({
  selector: 'app-article-card',
  standalone: true,
  imports: [CommonModule, LucidePen, LucideTrash2, RouterLink, LucideHeart, LucideMessageCircleMore, LucideMoreHorizontal],
  templateUrl: './article-card.html',
})
export class ArticleCard {
  @Input({ required: true }) article!: Article;

  private store = inject(Store);
  private articlesService = inject(ArticlesService);
  private router = inject(Router);

  authstate = this.store.selectSignal(selectAuthState);
  isFavorited = signal(false);
  unfavorited = output<void>();

  ngOnInit() {
    this.isFavorited.set(this.article.favorited);
  }

  toggleFavorite() {
    const slug = this.article.slug;
    if (this.isFavorited()) {
      this.articlesService.unfavoriteArticle(slug).subscribe({
        next: () => {
          this.isFavorited.set(false);
          this.article.favorited = false;
          this.article.favoritesCount--;
          this.unfavorited.emit();
        },
        error: (err) => console.error(err)
      });
    } else {
      this.articlesService.favoriteArticle(slug).subscribe({
        next: () => {
          this.isFavorited.set(true);
          this.article.favorited = true;
          this.article.favoritesCount++;
        },
        error: (err) => console.error(err)
      });
    }
  }

  onDelete() {
    if (confirm(`voulez-vous vraiment supprimer cet article ?`)) {
      this.articlesService.deleteArticle(this.article.slug).subscribe({
        next: () => this.router.navigate(['/dashboard/my-articles']),
        error: (err) => console.error(err)
      });
    }
  }
}