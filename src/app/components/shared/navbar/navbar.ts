import { Component } from '@angular/core';
import { RouterModule,Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  constructor(private readonly router: Router) {}

   buscarHeroe(termino: string) {
    console.log("ingreso a buscar");
    this.router.navigate(['/buscar', termino]);
  }

}
