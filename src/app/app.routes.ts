import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Heroes } from './components/heroes/heroes';
import { Heroe } from './components/heroe/heroe';
import { Buscador } from './components/buscador/buscador';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'heroes', component: Heroes },
  { path: 'heroe/:id', component: Heroe },
  { path: 'buscar/:termino', component: Buscador },
  { path: '**', pathMatch: 'full', redirectTo: 'home' }
];