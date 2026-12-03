import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FieldError } from '../../components/field-error/field-error';
import { TrajetInput } from '../../models/trajet.model';
import { PrixPipe } from '../../pipes/prix-pipe';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';
import { TrajetService } from '../../services/trajet.service';
import { dateFutureValidator, villesDifferentesValidator } from '../../validators/covoit-validators';

/** Convertit une date ISO en valeur pour <input type="datetime-local"> (YYYY-MM-DDTHH:mm). */
function versDatetimeLocal(iso: string): string {
  return iso.slice(0, 16);
}

/** Formulaire de création (/trajets/nouveau) et de modification (/trajets/:id/modifier). */
@Component({
  selector: 'app-trajet-form',
  imports: [ReactiveFormsModule, RouterLink, FieldError, PrixPipe],
  templateUrl: './trajet-form.html',
})
export class TrajetForm implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private trajetService = inject(TrajetService);
  private notifications = inject(NotificationService);
  private auth = inject(AuthService);

  /** Paramètre de route ":id", injecté via withComponentInputBinding(). Absent en création. */
  readonly id = input<string>();

  protected modeEdition = computed(() => !!this.id());
  protected envoi = signal(false);
  protected chargementTrajet = signal(false);

  protected villesSuggerees = ['FST', 'Campus El Manar', 'ENIT', 'INSAT', 'Ariana', 'Centre-ville', 'La Marsa', 'Radès', 'Bardo'];

  protected form = this.fb.nonNullable.group(
    {
      depart: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(60)]],
      arrivee: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(60)]],
      dateDepart: ['', [Validators.required, dateFutureValidator(30)]],
      places: [3, [Validators.required, Validators.min(1), Validators.max(8)]],
      prix: [3, [Validators.required, Validators.min(0), Validators.max(100)]],
    },
    { validators: villesDifferentesValidator('depart', 'arrivee') },
  );

  ngOnInit() {
    const id = Number(this.id());
    if (!id) return;
    this.chargementTrajet.set(true);
    this.trajetService.obtenir(id).subscribe({
      next: (t) => {
        if (!this.auth.peutGerer(t.conducteurId)) {
          this.notifications.erreur('Vous ne pouvez modifier que vos propres trajets.');
          this.router.navigate(['/trajets', id]);
          return;
        }
        this.form.setValue({
          depart: t.depart,
          arrivee: t.arrivee,
          dateDepart: versDatetimeLocal(t.dateDepart),
          places: t.places,
          prix: t.prix,
        });
        this.chargementTrajet.set(false);
      },
      error: () => this.router.navigate(['/trajets']),
    });
  }

  enregistrer() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const data: TrajetInput = {
      ...v,
      depart: v.depart.trim(),
      arrivee: v.arrivee.trim(),
      dateDepart: `${v.dateDepart}:00`,
      places: Number(v.places),
      prix: Number(v.prix),
    };
    this.envoi.set(true);
    const requete = this.modeEdition()
      ? this.trajetService.modifier(Number(this.id()), data)
      : this.trajetService.creer(data);

    requete.subscribe({
      next: (t) => {
        this.notifications.succes(this.modeEdition() ? 'Trajet modifié' : 'Trajet publié !');
        this.router.navigate(['/trajets', t.id]);
      },
      error: () => this.envoi.set(false),
    });
  }
}
