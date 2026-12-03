import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
})
export class Navbar {
  protected auth = inject(AuthService);
  protected menuOuvert = signal(false);

  basculerMenu() {
    this.menuOuvert.update((o) => !o);
  }

  deconnexion() {
    this.menuOuvert.set(false);
    this.auth.logout();
  }
}
