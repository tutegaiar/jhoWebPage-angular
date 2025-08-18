import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // <- ¡ESTE ES EL QUE FALTA!
import {
  TarjetasFlipComponent,
  Tarjeta,
} from '../tarjetas-flip/tarjetas-flip.component';
import { RevealOnScrollDirective } from '@shared/directives/reveal-on-scroll.directive';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, TarjetasFlipComponent, RevealOnScrollDirective], // <-- Agregá CommonModule acá
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {
  tarjetas: Tarjeta[] = [
    {
      imagen: 'assets/natacion-ninos.jpg',
      titulo: 'Deportes',
      descripcion:
        'Habilidad motriz, sano crecimiento, juego en equipo, valores deportivos y pensamiento estratégico, son parte de nuestra esencia, descubrilos…',
      link: 'deportes',
    },
    {
      imagen: 'assets/idiomas.jpg',
      titulo: 'Idiomas',
      descripcion:
        'Conocé los diferentes idiomas y examenes para los que nos preparamos',
      link: 'idiomas',
    },
    {
      imagen: 'assets/pastoral.jpg',
      titulo: 'pastoral',
      descripcion:
        'Creemos en un Colegio en clave Pastoral, esto significa que todo lo que realizamos en nuestra escuela está atravesado por una visión cristiana, dándole auténtica identidad evangelizadora, centrada en la persona de Jesús.',
      link: 'Pastoral',
    },
  ];
  constructor(private router: Router) {}
  irAInscripciones() {
    this.router.navigate(['/inscripciones']);
  }
  irAInicial() {
    this.router.navigate(['/maternal-inicial']);
  }
  irAPrimaria() {
    this.router.navigate(['/primaria']);
  }
  irASecundaria() {
    this.router.navigate(['/secundaria']);
  }
}
