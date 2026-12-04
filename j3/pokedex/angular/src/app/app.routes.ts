import { Routes } from '@angular/router';
import { HomePage } from './pages/home-page/home-page';
import { PokemonPage } from './pages/pokemon-page/pokemon-page';
import { NotFoundPage } from './pages/not-found-page/not-found-page';
import { TeamPage } from './pages/team-page/team-page';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'pokemon/:name', component: PokemonPage },
  { path: 'equipe', component: TeamPage },
  // Any other address
  { path: '**', component: NotFoundPage },
];
