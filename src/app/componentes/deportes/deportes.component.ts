import { Component } from '@angular/core';
import { RevealOnScrollDirective } from '@shared/directives/reveal-on-scroll.directive';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-deportes',
  imports: [RevealOnScrollDirective, CommonModule],
  templateUrl: './deportes.component.html',
  styleUrl: './deportes.component.scss',
})
export class DeportesComponent {
  images: string[] = [
    'assets/natacion1.jpeg',
    'assets/natacion2.jpeg',
    'assets/natacion1.jpeg',
  ];

  currentIndex: number = 0;

  nextSlide(): void {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prevSlide(): void {
    this.currentIndex =
      (this.currentIndex - 1 + this.images.length) % this.images.length;
  }
  imagenHeader: string = 'assets/piletaHeader.avif';
  escuelas = [
    {
      imagen: 'assets/secundaria-escalera.jpeg',
      alt: 'educacion fisica',
      titulo: 'Educación Física y Deportes',
      descripcion:
        'La propuesta de Ed. Física tiene como prioridad la formación integral de la persona y está en permanente articulación con las demás disciplinas y proyectos del Colegio. ',

      tituloLista: 'Nivel Inicial',
      descripcion2: 'Nuestras principales herramientas son:',
      lista: [
        'el juego.',
        'el movimiento.',
        'el pensamiento estratégico para el.',
        'desarrollo del pensamiento crítico',
      ],
      descripcion3: 'Nuestra Metas son:',
      lista2: [
        'Descubrir el mundo que lo rodea y  sus propias capacidades',
        'Incorporar hábitos de orden, respeto y disciplina',
        'adquirir una formación física de base que se transformará en destrezas y técnicas deportivas.',
      ],
      descripcion4: 'Nuestra propuesta:',
      lista3: [
        '1 estímulo semanal de Ed. Física en sala de 2 años en el turno mañana.',
        '2 estímulos semanales  de Ed. Física a partir de sala de 3 años. en el turno mañana.',
      ],
    },
    {
      imagen: 'assets/secundaria-escalera.jpeg',
      alt: 'Nivel Primario',
      titulo: 'Nivel Primario',
      descripcion:
        'Acompañamos los cambios propios del crecimiento atendiendo progresivamente a las distintas necesidades de nuestros alumnos, poniendo especial acento en el deporte para desarrollar una buena actitud con los compañeros, adversarios, jueces y docentes.  ',

      tituloLista: 'Nuestra propuesta',
      descripcion2: 'Nuestras principales herramientas son:',
      lista: [
        '2 estímulos semanales de Ed. Física de 1° a 6° año en el turno mañana.',
        '1 estímulo semanal de iniciación deportiva en 1° y 2° año en el turno tarde en instalaciones del Colegio.',
        'Intercasas de 1° a 6° año',
        'Torneos y encuentros amistosos',
        '1 tarde de campo de deportes a partir de 3° año para la práctica de Vóley, Hockey y Fútbol, en las siguientes sedes: Club SAG Olivos, Banade Fútbol',
        'Ofrecemos conocimientos básicos de Fútbol femenino y Rugby Tag masculino.',
      ],
    },
    {
      imagen: 'assets/secundaria-escalera.jpeg',
      alt: 'Nivel Secundario',
      titulo: 'Nivel Secundario',
      descripcion:
        'Forjamos un gran sentido de pertenencia y responsabilidad. Los alumnos no sólo se comprometen con su equipo sino también, asumen mayores responsabilidades como organizar torneos Internos de Fútbol y Vóley, intercasas Olímpicas, Torneos de Primaria, etc.  ',

      tituloLista: 'Nuestra propuesta:',
      lista: [
        '2 estímulos semanales de Ed. Física: 1 clase de Natación y 1 clase de Polideportivo, ambos  en turnos tarde. ',
        '1 tarde de campo de deportes de 1° a 6° año para la práctica de Natación, Vóley, Hockey y Fútbol, en las siguientes sedes: Club SAG Olivos, Club Centro Naval, Club Teléfonos, Banade Fútbol, Club Obras Públicas. ',
        'Intercasas olímpicas',
        'Torneos internos',
        'Torneos intercolegiales',
      ],
    },
  ];
}
