import { Component, OnInit, inject, ViewChild } from '@angular/core';
import { CommonModule, DatePipe, UpperCasePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ArticlesService } from 'src/app/core/services/articles.service';
import { Store } from '@ngrx/store';
import { selectAuthState } from 'src/app/store/auth/auth.selectors';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { signal } from '@angular/core';
import { ArticleComment } from '@app/shared';

@Component({
  selector: 'app-article-details',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DatePipe, UpperCasePipe, RouterLink, ArticleComment],
  templateUrl: './article-details.html',
  styles: ``
})
export class ArticleDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private articlesService = inject(ArticlesService);
  private store = inject(Store);
  private fb = inject(FormBuilder);

  article = signal<any>(null);
  isloading = signal(true);
  hasError = signal(false);
  authState = this.store.selectSignal(selectAuthState);
  
  commentForm = this.fb.group({
    body: ['', [Validators.minLength(20), Validators.required]]
  });

  isSubmittingComment = false;

  @ViewChild(ArticleComment) commentComponent!: ArticleComment;

  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.articlesService.getArticle(slug).subscribe({
        next: (res) => {
          setTimeout(() => {
            this.article.set(res.article);
            this.isloading.set(false);
          }, 200);
        },
        error: (err) => {
          console.error(err);
          this.isloading.set(false);
          this.hasError.set(true);
        }
      });
    }
  }

  onSubmitComment() {
    if (this.commentForm.invalid || !this.article()) return;
    
    this.isSubmittingComment = true;
    const slug = this.article()!.slug;
    const body = this.commentForm.value.body!;
    this.articlesService.addComment(slug, body).subscribe({
      next: () => {
        this.commentForm.reset();
        this.isSubmittingComment = false;
        if (this.commentComponent) {
          this.commentComponent.refresh();
        }
      },
      error: (err) => {
        console.error(err);
        this.isSubmittingComment = false;
      }
    });
  }
}