import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { SidebarComponent } from 'src/app/shared';
import { selectAuthState } from 'src/app/store/auth/auth.selectors';

@Component({
  selector: 'app-layout',
  imports:[Header, RouterOutlet, Footer, SidebarComponent],
  templateUrl: './layout.html',
})
export class Layout {
  private store = inject(Store);
  authState = this.store.selectSignal(selectAuthState);
}
