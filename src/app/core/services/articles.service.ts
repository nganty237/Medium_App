import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, BehaviorSubject, tap, catchError, throwError } from 'rxjs';
import { Article, ArticlesResponse, ArticleResponse, CreateArticleRequest, UpdateArticleRequest, Comment } from '../models/article.model';

@Injectable({
  providedIn: 'root',
})
export class ArticlesService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3000/api';
  private articles$ = new BehaviorSubject<Article[]>([])
  public articles = this.articles$.asObservable();

  getArticles(limit: number = 15, offset: number = 0, author?: string, favorited?: string): Observable<ArticlesResponse> {
    let params: any = { limit: limit.toString(), offset: offset.toString() };
    if (author) {
      params.author = author;
    }
    if (favorited) {
      params.favorited = favorited;
    }
    return this.http.get<ArticlesResponse>(`${this.baseUrl}/articles`, { params }).pipe(
      tap((response) => this.articles$.next(response.articles))
    );
  }

  getArticle(slug: string): Observable<ArticleResponse> {
    return this.http.get<ArticleResponse>(`${this.baseUrl}/articles/${slug}`).pipe(
      tap((response) => {
        const articles = this.articles$.value;
        const newArticles = [...articles, response.article];
        this.articles$.next(newArticles);
      })
    )
  }

  createArticle(article: CreateArticleRequest['article']): Observable<ArticleResponse> {
    return this.http.post<ArticleResponse>(`${this.baseUrl}/articles`, { article }).pipe(
      tap((response) => {
        const articles = this.articles$.value;
        const newArticles = [...articles, response.article];
        this.articles$.next(newArticles);
      })
    );
  }

  updateArticle(slug: string, article: UpdateArticleRequest['article']): Observable<ArticleResponse> {
    return this.http.put<ArticleResponse>(`${this.baseUrl}/articles/${slug}`, { article }).pipe(
      tap((response) => {
        const articles = this.articles$.value;
        const newArticles = articles.map((a) => a.slug === slug ? response.article : a);
        this.articles$.next(newArticles);
      })
    );
  }

  deleteArticle(slug: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/articles/${slug}`).pipe(
      tap(() => {
        const articles = this.articles$.value;
        const newArticles = articles.filter((a) => a.slug !== slug);
        this.articles$.next(newArticles);
      })
    );
  }

  addComment(slug: string, body: string): Observable<{ comment: Comment }> {
  return this.http.post<{ comment: Comment }>(`${this.baseUrl}/articles/${slug}/comments`, { comment: { body } })
    .pipe(
      tap((response) => {
        const currentArticles = this.articles$.value;
        const index = currentArticles.findIndex(article => article.slug === slug);

        if (index !== -1) {
          const article = currentArticles[index];
          const updatedComments = [...(article.comments || []), response.comment];
          const updatedArticle = { ...article, comments: updatedComments };

          const newArticles = [...currentArticles];
          newArticles[index] = updatedArticle;
          this.articles$.next(newArticles);
        }
      }),
      catchError(err => {
        console.error('Erreur lors de l’ajout du commentaire', err);
        return throwError(() => err);
      })
    );
 }

 getComments(slug: string): Observable<{ comments: Comment[] }> {
  return this.http.get<{ comments: Comment[] }>(`${this.baseUrl}/articles/${slug}/comments`)
    .pipe(
      tap((response) => {
        const currentArticles = this.articles$.value;
        const index = currentArticles.findIndex(a => a.slug === slug);
        if (index !== -1) {
          const updatedArticle = {
            ...currentArticles[index],
            comments: response.comments
          };
          const newArticles = [...currentArticles];
          newArticles[index] = updatedArticle;
          this.articles$.next(newArticles);
        }
      })
    );
  }
  
  favoriteArticle(slug: string): Observable<ArticleResponse> {
    return this.http.post<ArticleResponse>(`${this.baseUrl}/articles/${slug}/favorite`, {});
  }

  unfavoriteArticle(slug: string): Observable<ArticleResponse> {
    return this.http.delete<ArticleResponse>(`${this.baseUrl}/articles/${slug}/favorite`);
  }
}
