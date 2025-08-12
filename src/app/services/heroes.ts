import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HeroesServices {

  private readonly heroes: InterfaceHeroe[] = [
    {
      nombre: 'Aquaman',
      bio: 'Capacidad telepática con la vida marina.',
      img: 'img/aquaman.png',
      aparicion: '1941-11-01',
      casa: 'DC'
    },
    {
      nombre: 'Batman',
      bio: 'Detective, fuerza y tecnología avanzada.',
      img: 'img/batman.png',
      aparicion: '1939-05-01',
      casa: 'DC'
    },
    {
      nombre: 'Daredevil',
      bio: 'Ciego con sentidos aumentados.',
      img: 'img/daredevil.png',
      aparicion: '1964-01-01',
      casa: 'Marvel'
    },
    {
      nombre: 'Hulk',
      bio: 'Fuerza que crece con la ira.',
      img: 'img/hulk.png',
      aparicion: '1962-05-01',
      casa: 'Marvel'
    },
    {
      nombre: 'Linterna Verde',
      bio: 'Construye objetos con el pensamiento.',
      img: 'img/linterna-verde.png',
      aparicion: '1940-06-01',
      casa: 'DC'
    },
    {
      nombre: 'Spider-Man',
      bio: 'Sentido arácnido, fuerza y agilidad.',
      img: 'img/spiderman.png',
      aparicion: '1962-08-01',
      casa: 'Marvel'
    },
    {
      nombre: 'Wolverine',
      bio: 'Regeneración y garras retráctiles.',
      img: 'img/wolverine.png',
      aparicion: '1974-11-01',
      casa: 'Marvel'
    }
  ];

  constructor() {
    console.log("Servicio de héroes listo.");
  }

  getHeroes(): InterfaceHeroe[] {
    return this.heroes;
  }

  getHeroe(idx: string) {
    return this.heroes[+idx]; // El signo + convierte string a number
  }


  buscarHeroes(termino: string): InterfaceHeroe[] {
    const resultado = this.heroes
      .map((heroe, index) => ({ ...heroe, idx: index }))
      .filter(h => h.nombre.toLowerCase().includes(termino.toLowerCase()));
    return resultado;
  }
  
}

export interface InterfaceHeroe {
  nombre: string;
  bio: string;
  img: string;
  aparicion: string;
  casa: string;
  idx?: number;
}

