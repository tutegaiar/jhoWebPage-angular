import { Component } from '@angular/core';
import { RevealOnScrollDirective } from '@shared/directives/reveal-on-scroll.directive';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-primaria',
  standalone: true,
  imports: [RevealOnScrollDirective, CommonModule],
  templateUrl: './primaria.component.html',
  styleUrl: './primaria.component.scss',
})
export class PrimariaComponent {
  cards = [
    {
      imagen: 'assets/primariaPage1.png',
      alt: 'Primaria',
      titulo: 'Educación Integral',
      descripcion:
        'Ofrecemos una educación completa que combina aprendizajes académicos, valores cristianos y desarrollo social, en un entorno inclusivo y personalizado. Nuestro equipo docente, junto a directivos y orientadores, acompaña a cada alumno en su crecimiento.',
      icon: `<svg width="24" height="24" fill="#1976d2" viewBox="0 0 24 24"><path d="M12 3L2 8.5v2l10 5.5 10-5.5v-2z"/><path d="M2 17.5l10 5.5 10-5.5v-2l-10 5.5-10-5.5z"/></svg>`,
    },
    {
      imagen: 'assets/primariaPage2.jpg',
      alt: 'Propuesta',
      titulo: 'Nuestra Propuesta',
      lista: [
        'Doble jornada obligatoria',
        'Inglés intensivo',
        'Informática educativa',
        'Educación Física y Campo de Deportes',
        'Natación obligatoria',
        'Educación Artística',
        'Pastoral y catequesis',
        'Equipo de Orientación Escolar',
        'Salidas Educativas y campamentos anuales',
      ],
      icon: `<svg width="24" height="24" fill="#43a047" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>`,
    },
    {
      imagen: 'assets/primariaPage3.jpg',
      alt: 'Inclusión',
      titulo: 'Inclusión',
      descripcion:
        'Promovemos una escuela que respeta y valora la diversidad. El Equipo de Orientación Escolar acompaña a docentes y estudiantes para que todos puedan aprender y participar.',
    },
    {
      imagen: 'assets/primariaPage4.png',
      alt: 'Familia y Escuela',
      titulo: 'Familia y Escuela',
      descripcion:
        'La participación de las familias es clave. Compartimos juntos actividades y celebraciones.',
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
