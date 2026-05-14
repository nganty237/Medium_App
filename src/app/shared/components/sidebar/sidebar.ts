import { Component, inject } from '@angular/core';
import { CommonModule, UpperCasePipe } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideHome, LucideFileText, LucideUser, LucideSettings, LucideLogOut } from '@lucide/angular';
import { Store } from '@ngrx/store';
import { AuthService } from 'src/app/core/services/auth';
import { AuthActions } from 'src/app/store/auth/auth.actions';
import { selectAuthState } from 'src/app/store/auth/auth.selectors';
import { Router } from '@angular/router';
@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports:[CommonModule, UpperCasePipe, RouterLink, RouterLinkActive, LucideHome, LucideFileText, LucideUser, LucideSettings, LucideLogOut],
  templateUrl: './sidebar.html',
  styles: ``,
})
export class SidebarComponent {
  private store = inject(Store);
  private authService = inject(AuthService);
  authState = this.store.selectSignal(selectAuthState);
  private router = inject(Router)

  logout(): void {
    this.authService.logOut();
    this.store.dispatch(AuthActions.logout());
    this.router.navigate(['/'])
  }
}

