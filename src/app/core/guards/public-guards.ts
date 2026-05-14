import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthService } from "../services/auth";

/*
Ce guard empêche les utilisateurs connectés d'accéder aux pages publiques (ex: Login).
Si l'utilisateur est connecté, il est redirigé vers le dashboard.
*/
export const publicGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authService = inject(AuthService);

  if (authService.isAuthenticated()) {
    router.navigate(['/dashboard']);
    return false;
  }
  
  return true;
};
