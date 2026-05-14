import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ArticlesService } from 'src/app/core/services/articles.service';
import { UpdateArticleRequest } from 'src/app/core/models/article.model';

@Component({
  selector: 'app-article-edit',
  standalone: true,
  imports:[CommonModule, ReactiveFormsModule],
  templateUrl: './article-edit.html',
  styles: ``,
})
export class ArticleEdit implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private articlesService = inject(ArticlesService);

  slug: string | null = null;
  isLoading = signal(true);
  isSubmitting = signal(false);

  articleForm = this.fb.group({
    title: [''],
    description: [''],
    body: [''],
    tagList: ['']
  });

  ngOnInit() {
    this.slug = this.route.snapshot.paramMap.get('slug');
    if (this.slug) {
      this.articlesService.getArticle(this.slug).subscribe({
        next: (res) => {
            const article = res.article;
            this.articleForm.patchValue({
              title: article.title,
              description: article.description,
              body: article.body,
              tagList: article.tagList ? article.tagList.join(', ') : ''
            });
          this.isLoading.set(false);
        },
        error: (err) => {
          console.error('Error fetching article', err);
          this.isLoading.set(false);
        }
      });
    }else {
      this.isLoading.set(false)
    }
  }

  onSubmit() {
     console.log('slug =', this.slug)
    
    if (!this.slug) return;

    this.isSubmitting.set(true);
    const formValue = this.articleForm.value;
    
    const tags = formValue.tagList
      ? formValue.tagList.split(',').map((tag: string) => tag.trim()).filter((tag: string) => tag.length > 0)
      : [];

    const request: UpdateArticleRequest['article'] = {
      title: formValue.title!,
      description: formValue.description!,
      body: formValue.body!,
      tagList: tags
    };

    this.articlesService.updateArticle(this.slug, request).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Error updating article', err);
        this.isSubmitting.set(false);
      }
    });
}
}
