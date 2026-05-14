import { Component } from '@angular/core';
import { ArticlesList } from '../../../articles/pages/articles-list/articles-list';
import { RightSidebarComponent } from '../../../../shared/components/right-sidebar/right-sidebar';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ArticlesList, RightSidebarComponent],
  templateUrl: './home.html',
  styles: ``,
})
export class Home {}
