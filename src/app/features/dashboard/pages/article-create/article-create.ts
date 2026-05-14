import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ArticlesService } from 'src/app/core/services/articles.service';
import { CreateArticleRequest } from 'src/app/core/models/article.model';

@Component({
  selector: 'app-article-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './article-create.html',
  styles: ``,
})
export class ArticleCreate {
  private fb = inject(FormBuilder);
  private articlesService = inject(ArticlesService);
  private router = inject(Router);

  articleForm = this.fb.group({
    title: ['', [Validators.required]],
    description: ['', [Validators.required]],
    body: ['', [Validators.required]],
    tagList: ['']
  });

  isSubmitting = false;

  onSubmit() {
    if (this.articleForm.invalid) return;

    this.isSubmitting = true;
    const formValue = this.articleForm.value;

    const tags = formValue.tagList
      ? formValue.tagList.split(',').map((tag: string) => tag.trim()).filter((tag: string) => tag.length > 0)
      : [];

    const request: CreateArticleRequest['article'] = {
      title: formValue.title!,
      description: formValue.description!,
      body: formValue.body!,
      tagList: tags
    };

    this.articlesService.createArticle(request).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.router.navigate(['/dashboard/home']);
      },
      error: (err) => {
        console.error('Error creating article:', err);
        this.isSubmitting = false;
      }
    });
  }
}
