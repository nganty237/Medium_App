import { createActionGroup, emptyProps, props } from '@ngrx/store';

export const AuthActions = createActionGroup({
  source: 'Auth/API',//prefixe le type de l'action [Auth/API]
  events: {
    'Register':props<{username:string;email:string;password:string}>(),
    'Login': props<{ email: string; password: string }>(),
    'Login Success': props<{ user: any }>(),
    'Login Failure': props<{ error: string }>(),
    'Logout': emptyProps(),
    'Get User': emptyProps(),
    'Get User Success': props<{ user: any }>(),
    'Get User Failure': props<{ error: string }>()
  }
});
