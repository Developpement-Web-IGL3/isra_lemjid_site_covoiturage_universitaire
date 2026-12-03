import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <div class="container page etat">
      <h1>404</h1>
      <p>Cette page n'existe pas.</p>
      <a routerLink="/trajets" class="btn btn-primary">Retour aux trajets</a>
    </div>
  `,
})
export class NotFound {}
