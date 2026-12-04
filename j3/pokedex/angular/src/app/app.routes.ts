import { Routes } from '@angular/router';
import { HomePage } from './pages/home-page/home-page';
import { PokemonPage } from './pages/pokemon-page/pokemon-page';
import { NotFoundPage } from './pages/not-found-page/not-found-page';
import { TeamPage } from './pages/team-page/team-page';

// The router sets the tab title from title; the Pokémon page sets its own
export const routes: Routes = [
  { path: '', component: HomePage, title: 'Pokédex · Angular' },
  { path: 'pokemon/:name', component: PokemonPage },
  { path: 'equipe', component: TeamPage, title: 'Mon équipe · Pokédex' },
  // Any other address
  { path: '**', component: NotFoundPage, title: 'Page introuvable · Pokédex' },
];
