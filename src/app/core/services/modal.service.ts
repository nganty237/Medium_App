import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class ModalService {
  private router = inject(Router);

  closeModal() {
    return this.router.navigate(['.', { outlets: { modal: null } }]);
  }

  // openModal(path: string | string[]) {
  //   const segments = Array.isArray(path) ? path : [path];
  //   return this.router.navigate([{ outlets: { modal: segments } }]);
  // }
}
