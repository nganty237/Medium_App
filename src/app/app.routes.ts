import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { publicGuard } from './core/guards/public-guards';
import { Layout } from './core/layout/layout/layout';

export const routes: Routes = [
    {
        path: '',
        component: Layout,
        children: [
            {
                path: "dashboard",
                canActivate: [authGuard],
                loadChildren: () => import("./features/dashboard/dashboard.routes").then(m => m.DASHBOARD_ROUTES)
            },
            {
                path: "",
                canActivate: [publicGuard],
                loadChildren: () => import("./features/landing/landing.routes").then(m => m.LANDING_ROUTES)
            },
        ]
    },
    {
        path: "auth",
        outlet: 'modal',
        canActivate: [publicGuard],
        loadChildren: () => import("./features/auth/auth.routes").then(m => m.AUTH_ROUTES)
    },
];