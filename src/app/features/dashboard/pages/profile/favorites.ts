import { Component, inject, ViewChild } from '@angular/core';
import { CommonModule, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectAuthState } from 'src/app/store/auth/auth.selectors';
import { ArticlesList } from '@app/dashboard';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, UpperCasePipe, RouterLink, ArticlesList],
  templateUrl: './favorites.html',
  styles: ``
})
export class Favorites {

  private store = inject(Store);
  authState = this.store.selectSignal(selectAuthState);
} 