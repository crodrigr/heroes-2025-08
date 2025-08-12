import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-heroe-tarjeta',
  imports: [CommonModule, RouterModule],
  templateUrl: './heroe-tarjeta.html',
  styleUrl: './heroe-tarjeta.css'
})
export class HeroeTarjeta {

  @Input() heroe: any = {};
  @Input() index: number = 0;

  @Output() heroeSeleccionado: EventEmitter<number> = new EventEmitter<number>();

  constructor(private readonly router: Router) { }

  ngOnInit(): void { }

  verHeroe() {
    this.heroeSeleccionado.emit(this.index);
    this.router.navigate(['/heroe', this.index]); 
  }

}
