import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeroesServices,InterfaceHeroe } from '../../services/heroes';
import { HeroeTarjeta } from '../heroe-tarjeta/heroe-tarjeta';

@Component({
  selector: 'app-buscador',
  imports: [CommonModule, HeroeTarjeta],
  templateUrl: './buscador.html',
  styleUrl: './buscador.css'
})
export class Buscador {

  heroes: InterfaceHeroe[] = [];
  termino: string = '';

  constructor(
    private readonly activatedRoute: ActivatedRoute,
    private readonly _heroesService: HeroesServices
  ) {}

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(params => {
      this.termino = params['termino'];
      this.heroes = this._heroesService.buscarHeroes(this.termino);
      console.log(this.heroes);
    });
  }

}
