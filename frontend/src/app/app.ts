import { Component, inject } from '@angular/core';
import { AuthService } from './services/auth.service';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Toasts } from './components/toasts/toasts';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Toasts],
  templateUrl: './app.html',
})
export class App {
  protected readonly annee = new Date().getFullYear();

  constructor() {
    // Une session restée dans le localStorage peut être périmée (API redémarrée, compte supprimé…)
    inject(AuthService).verifierSession();
  }
}
