import { Component, inject, signal, Input, OnInit } from '@angular/core';
import { ArticlesService } from '@app/core';
import { Comment } from '@app/core'; 
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-article-comment',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './article-comment.html',
  styles: ``,
})
export class ArticleComment implements OnInit {
  private articleService = inject(ArticlesService);

  @Input() slug!: string;

  comments = signal<Comment[]>([]);
  isLoading = signal(false);
  error = signal<string | null>(null);

  ngOnInit(): void {
    if (this.slug) {
      this.loadComments();
    }
  }

  loadComments(): void {
    this.isLoading.set(true);
    this.error.set(null);
    this.articleService.getComments(this.slug).subscribe({
      next: (res) => {
        this.comments.set(res.comments);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Erreur chargement commentaires', err);
        this.error.set('Impossible de charger les commentaires.');
        this.isLoading.set(false);
      }
    });
  }

  refresh(): void {
    this.loadComments();
  }
}