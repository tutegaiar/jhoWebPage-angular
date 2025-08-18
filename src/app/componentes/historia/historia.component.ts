import { Component } from '@angular/core';
import { RevealOnScrollDirective } from '@shared/directives/reveal-on-scroll.directive';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-historia',
  imports: [RevealOnScrollDirective, CommonModule],
  templateUrl: './historia.component.html',
  styleUrl: './historia.component.scss',
})
export class HistoriaComponent {
  escuelas = [
    {
      imagen: 'assets/secundaria-escalera.jpeg',
      alt: 'Fundación Colegio JHO',
      titulo: 'Fundación Colegio JHO',
      descripcion:
        'El colegio Jesús en el Huerto de los Olivos fue fundado por Mons. Julio I. Bastos el IV- IV-MCMLIX.',
      lista: [],
    },

    // Agregá más objetos según sea necesario
  ];
}
