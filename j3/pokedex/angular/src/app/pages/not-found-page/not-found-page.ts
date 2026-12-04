import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  template: `
    <h1>Page introuvable</h1>
    <p>Cette adresse ne correspond à aucune page. <a routerLink="/">Retour à la liste</a></p>
  `,
})
export class NotFoundPage {}
