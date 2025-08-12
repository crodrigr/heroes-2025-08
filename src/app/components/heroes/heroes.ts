import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

import { HeroesServices, InterfaceHeroe } from '../../services/heroes';
import { HeroeTarjeta } from '../heroe-tarjeta/heroe-tarjeta';

@Component({
  selector: 'app-heroes',
  imports: [CommonModule, RouterModule, HeroeTarjeta],
  templateUrl: './heroes.html',
  styleUrl: './heroes.css'
})
export class Heroes implements OnInit {

  heroes: InterfaceHeroe[] = [];

  constructor(
    private readonly _heroesService: HeroesServices,
    private readonly router: Router
  ) {}

  ngOnInit() {
    this.heroes = this._heroesService.getHeroes();
  }

  verHeroe(idx: number) {
    this.router.navigate(['/heroe', idx]);
  }

}
