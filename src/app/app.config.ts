import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  importProvidersFrom,
  isDevMode,
} from '@angular/core';
import { provideEffects } from '@ngrx/effects';
import { AuthEffects } from './store/auth/auth.effects';
import { provideHttpClient, withInterceptors,withFetch } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { CoreModule } from './core';
import { jwtInterceptor } from './core/interceptors/jwt-interceptor';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { authReducer } from './store/auth/auth.reducer';
import { articlesReducer } from './store/articles/articles.reducer';
import * as articlesEffects from './store/articles/articles.effects';
import { provideLucideIcons,LucidePen,LucideMessageCircleMore,LucideTrash2, LucideHeart, LucideMessageCircle, LucideUser, LucideSettings, LucideLogOut, LucidePlus, LucideEdit, LucideHome, LucideSearch, LucideBell, LucideBookmark, LucideEye, LucideMoreHorizontal, LucideBookMarked, LucideTag, LucideUsers, LucideTrendingUp, LucideFeather, LucideArrowRight, LucideFileText } from '@lucide/angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideEffects(AuthEffects, articlesEffects),
    importProvidersFrom(CoreModule),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([jwtInterceptor]), withFetch()),
    provideClientHydration(withEventReplay()),
    provideStore({
      auth: authReducer,
      articles: articlesReducer
    }),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() }),
    provideLucideIcons(LucideHeart,LucidePen, LucideMessageCircle,LucideMessageCircleMore,LucideTrash2, LucideUser, LucideSettings, LucideLogOut, LucidePlus, LucideEdit, LucideHome, LucideSearch, LucideBell, LucideBookmark, LucideEye, LucideMoreHorizontal, LucideBookMarked, LucideTag, LucideUsers, LucideTrendingUp, LucideFeather, LucideArrowRight, LucideFileText),
  ],
};
