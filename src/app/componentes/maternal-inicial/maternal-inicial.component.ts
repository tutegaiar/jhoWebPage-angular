import { Component } from '@angular/core';
import { RevealOnScrollDirective } from '@shared/directives/reveal-on-scroll.directive';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-maternal-inicial',
  imports: [RevealOnScrollDirective, CommonModule],
  templateUrl: './maternal-inicial.component.html',
  styleUrl: './maternal-inicial.component.scss',
})
export class MaternalInicialComponent {
  cards = [
    {
      imagen: 'assets/primariaPage1.png',
      alt: 'secundaria',
      titulo: 'Maternal e Inicial ',
      descripcion:
        'Acompañamos el desarrollo integral de cada alumno, potenciando sus capacidades y fortaleciendo vínculos de confianza. Fomentamos que descubran sus dones y talentos para ponerlos al servicio de los demás, promoviendo el trabajo colaborativo, la empatía y el respeto dentro de la sala',
    },
    {
      imagen: 'assets/primariaPage2.jpg',
      alt: 'Propuesta',
      titulo: 'Nuestra Propuesta',
      lista: [
        'Simple escolaridad: 1, 2 y 3 años',
        'Jornada extendida: 1, 2, 3, 4 y 5 años',
        'Educación física, musical',
        'Pastoral y catequesis',
        'Salidas y experiencias vivenciales.',
      ],
      icon: `<svg width="24" height="24" fill="#43a047" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>`,
    },
    {
      imagen: 'assets/primariaPage3.jpg',
      alt: 'Inclusión',
      titulo: 'Equipo de orientacion escolar',
      descripcion:
        'En nuestra escuela creemos en el valor de la diversidad, por lo que la inclusión de todos los alumnos es un objetivo presente en la vida cotidiana. El Equipo de Orientación Escolar orienta, acompaña y asesora a los docentes en la propuesta, consenso e implementación de actividades diseñadas para que cada grupo de niños pueda aprender y desarrollarse, garantizando que el aprendizaje sea posible para todos.',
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
