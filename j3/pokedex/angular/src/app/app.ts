import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TeamStore, teamSize } from './team-store';

// Replaced at build time by ng build --define, missing with ng serve
declare const COMMIT: string | undefined;

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly teamStore = inject(TeamStore);
  protected readonly teamSize = teamSize;
  // typeof does not throw when COMMIT was never defined
  protected readonly commit = typeof COMMIT === 'undefined' ? undefined : COMMIT;
}
