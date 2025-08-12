import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeroesServices } from '../../services/heroes';

@Component({
  selector: 'app-heroe',
  imports: [CommonModule, RouterModule],
  templateUrl: './heroe.html',
  styleUrl: './heroe.css'
})
export class Heroe {

  heroe: any = {};

  constructor(
    private readonly activatedRoute: ActivatedRoute,
    private readonly _heroesService: HeroesServices
  ) {
    this.activatedRoute.params.subscribe(params => {
      this.heroe = this._heroesService.getHeroe(params['id']);
    });
  }

}
