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
  cards = [
    {
      imagen: 'assets/primariaPage1.png',
      alt: 'deportes',
      titulo: 'Natación en nuestra escuela ',
      descripcion:
        'Contamos con un natatorio propio de 25 x 10 mts en los edificios de Primaria y Secundaria. La natación es un sello distintivo en la formación de nuestros alumnos, acompañándolos desde los primeros años hasta el egreso.',
    },
    {
      imagen: 'assets/primariaPage2.jpg',
      alt: 'Propuesta',
      titulo: 'Inicial y Primer Ciclo de Primaria',
      lista: [
        'Salas de 2 y 3 años: Ambientación al agua con propuestas recreativas y participación de los padres. (1 clase opcional semanal, fuera del horario escolar)',
        'Salas de 4 y 5 años: Confianza y flotación a través del juego. (1 clase semanal dentro de la jornada escolar)',
        '1º a 3º de Primaria: Juegos y desplazamientos básicos con piernas y brazos. (1 clase semanal dentro de la jornada escolar)',
      ],
      icon: `<svg width="24" height="24" fill="#43a047" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>`,
    },
    {
      imagen: 'assets/primariaPage3.jpg',
      alt: 'Inclusión',
      titulo: 'Segundo Ciclo de Primaria y Secundaria',
      lista: [
        'Desde 4º de Primaria: Coordinación de movimientos y respiración. Al finalizar, los alumnos dominan nociones de crol y espalda, y algunos participan en encuentros intercolegiales. (1 clase semanal dentro de la jornada escolar)',
        'Secundaria: Perfeccionamiento de los 4 estilos, waterpolo y seguridad acuática. ➝ Opción de elegir Natación como deporte, integrando el equipo que compite en la Liga LEN y la Liga Norte.',
      ],
    },
    {
      imagen: 'assets/primariaPage4.png',
      alt: 'Educación Física y Deportes',
      titulo: 'Familia y Escuela',
      descripcion:
        'Promovemos el compromiso y la participación activa de las familias en nuestra comunidad educativa, acompañándonos en las distintas propuestas que llevamos adelante, tales como:',
      subtitulo: 'Actividades para padres',
      lista: [
        'Reuniones de padres y entrevistas personalizadas',
        'Clases abiertas',
        'Celebraciones',
        'Cierres de proyectos',
      ],
      icon: `<svg width="24" height="24" fill="#e53935" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"/></svg>`,
    },
    {
      imagen: 'assets/primariaPage4.png',
      alt: 'Familia y Escuela',
      titulo: 'Familia y Escuela',
      descripcion:
        'Promovemos el compromiso y la participación activa de las familias en nuestra comunidad educativa, acompañándonos en las distintas propuestas que llevamos adelante, tales como:',
      lista: [
        'Reuniones de padres y entrevistas personalizadas',
        'Clases abiertas',
        'Celebraciones',
        'Cierres de proyectos',
      ],
      icon: `<svg width="24" height="24" fill="#e53935" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"/></svg>`,
    },
  ];
  galeria = [
    { src: 'assets/primariaPage3.jpg', alt: 'Clase de arte' },
    { src: 'assets/primariaPage4.png', alt: 'Recreo' },
    { src: 'assets/primaria3.jpg', alt: 'Laboratorio' },
    { src: 'assets/primaria4.jpg', alt: 'Deportes' },
    // Agregá más imágenes si querés
  ];

  lightboxAbierto = false;
  imagenActual: { src: string; alt: string } | null = null;

  abrirLightbox(img: { src: string; alt: string }) {
    this.imagenActual = img;
    this.lightboxAbierto = true;
  }

  cerrarLightbox() {
    this.lightboxAbierto = false;
    this.imagenActual = null;
  }
  navegarImagen(direccion: 'anterior' | 'siguiente') {
    if (!this.imagenActual || !this.galeria.length) return;

    const indiceActual = this.galeria.findIndex(
      (img) => img.src === this.imagenActual?.src
    );
    let nuevoIndice =
      direccion === 'anterior' ? indiceActual - 1 : indiceActual + 1;

    // Aseguramos que el índice esté dentro de los límites
    if (nuevoIndice < 0) nuevoIndice = this.galeria.length - 1; // Ir al último
    if (nuevoIndice >= this.galeria.length) nuevoIndice = 0; // Ir al primero

    this.imagenActual = this.galeria[nuevoIndice];
  }
}
