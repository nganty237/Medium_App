import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { AuthActions } from 'src/app/store/auth/auth.actions';
import { selectAuthError, selectAuthIsLoading } from 'src/app/store/auth/auth.selectors';

import { LucideMail, LucideLock, LucideX, LucideLogIn } from '@lucide/angular';

@Component({
  selector: 'app-sign-in',
  imports: [ReactiveFormsModule, RouterLink, LucideMail, LucideLock, LucideX, LucideLogIn],
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.css',
})
export class SignIn {
  private fb = inject(FormBuilder);
  private store = inject(Store);

  errorMessage = this.store.selectSignal(selectAuthError);
  isLoading = this.store.selectSignal(selectAuthIsLoading);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  onSubmit() {
    if (this.form.invalid) return;

    const { email, password } = this.form.value;

    this.store.dispatch(AuthActions.login({
      email: email!,
      password: password!
    }));
  }
}
