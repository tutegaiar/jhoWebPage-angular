import { Component } from '@angular/core';
import { SafePipe } from '../../safe.pipe';
import { CommonModule } from '@angular/common'; // 👈 esto es lo nuevo
import { RevealOnScrollDirective } from '@shared/directives/reveal-on-scroll.directive';


@Component({
  selector: 'app-inscripciones',
  imports: [SafePipe,CommonModule,RevealOnScrollDirective],
  templateUrl: './inscripciones.component.html',
  styleUrl: './inscripciones.component.scss'
})
export class InscripcionesComponent {
  googleFormUrl: string = 'https://docs.google.com/forms/d/e/1FAIpQLSdmG5XKN7yEWZPhjXDD6fVdcyWqSeTQgwaHPNBZUTogpzLevw/viewform?usp=header';
  imagenes: string[] = [
    'assets/chicos_secundaria.jpg',
    'assets/chicos_primaria.png',
    'assets/ninos-jugando-1.jpg',
  ];

}
