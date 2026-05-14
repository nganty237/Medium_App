import { Routes } from "@angular/router";

export const AUTH_ROUTES: Routes = [
    {
        path:"signIn",
        loadComponent: () => import('./pages/sign-in/sign-in').then(m => m.SignIn)
    },
    {
        path:"register",
        loadComponent: () => import('./pages/register/register').then(m => m.Register)
    },
] 