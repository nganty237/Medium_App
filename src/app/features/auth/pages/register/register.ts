import { Component,inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink,Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth';
import { Store } from '@ngrx/store';
import { AuthActions } from 'src/app/store/auth/auth.actions';
import { LucideUser, LucideMail, LucideLock, LucideX, LucideUserPlus } from '@lucide/angular';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink, LucideUser, LucideMail, LucideLock, LucideX, LucideUserPlus],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
    private fb = inject(FormBuilder)
    // private auth = inject(AuthService)
    // private router = inject(Router)
    private store = inject(Store)
    errorMessage = ""
  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(4)]],
    email: ['', [Validators.required, Validators.email]],
    password:['', [Validators.required, Validators.minLength(8)]],
  })
 onSubmit(){
  if(this.form.invalid){
    return
  }
  const {name, email, password} = this.form.value

  this.store.dispatch(AuthActions.register({username:name!, email:email!, password:password!}))
 }
}
