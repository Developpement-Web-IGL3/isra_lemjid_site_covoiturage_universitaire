import { Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FieldError } from '../../components/field-error/field-error';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, FieldError],
  templateUrl: './login.html',
})
export class Login {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private notifications = inject(NotificationService);

  /** Query param "?returnUrl=..." posé par authGuard. */
  readonly returnUrl = input<string>();

  protected envoi = signal(false);

  protected form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    motDePasse: ['', [Validators.required, Validators.minLength(6)]],
  });

  connexion() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.envoi.set(true);
    this.auth.login(this.form.getRawValue()).subscribe({
      next: ({ user }) => {
        this.notifications.succes(`Bienvenue ${user.nom} !`);
        this.router.navigateByUrl(this.returnUrl() || '/trajets');
      },
      error: () => this.envoi.set(false),
    });
  }
}
