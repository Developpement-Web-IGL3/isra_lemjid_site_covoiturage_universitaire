import { Injectable, signal } from '@angular/core';

export type TypeNotification = 'succes' | 'erreur' | 'info';

export interface Notification {
  id: number;
  type: TypeNotification;
  message: string;
}

/** Messages "toast" affichés en haut à droite de l'écran. */
@Injectable({ providedIn: 'root' })
export class NotificationService {
  private compteur = 0;
  private liste = signal<Notification[]>([]);
  readonly notifications = this.liste.asReadonly();

  succes(message: string) {
    this.afficher('succes', message);
  }

  erreur(message: string) {
    this.afficher('erreur', message, 6000);
  }

  info(message: string) {
    this.afficher('info', message);
  }

  fermer(id: number) {
    this.liste.update((l) => l.filter((n) => n.id !== id));
  }

  private afficher(type: TypeNotification, message: string, duree = 4000) {
    const id = ++this.compteur;
    this.liste.update((l) => [...l, { id, type, message }]);
    setTimeout(() => this.fermer(id), duree);
  }
}
