import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SlideInFromSideDirective } from '@shared/directives/SlideInFromSideDirective';
import { RevealOnScrollDirective } from '@shared/directives/reveal-on-scroll.directive';
@Component({
  selector: 'app-autoridades',
  imports: [CommonModule, RevealOnScrollDirective, SlideInFromSideDirective],
  templateUrl: './autoridades.component.html',
  styleUrl: './autoridades.component.scss',
})
export class AutoridadesComponent {
  autoridades = [
    {
      nombre: 'Alberto Scheinig',
      rol: 'Representante Legal y Director General',
      foto: 'assets/autoridades/foto1.jpg',
    },
    {
      nombre: 'Pbro. Mariano Caracciolo',
      rol: 'Párroco y Director Pastoral',
      foto: 'assets/autoridades/foto2.jpg',
    },
    {
      nombre: 'Ma.Susana Ramírez',
      rol: 'Administradora',
      foto: 'assets/autoridades/foto3.jpg',
    },
    {
      nombre: 'Carina Laffan',
      rol: 'Directora Nivel Maternal',
      foto: 'assets/autoridades/foto4.jpg',
    },
    {
      nombre: 'Carolina Franzoni',
      rol: 'Directora Nivel Inicial',
      foto: 'assets/autoridades/foto5.jpg',
    },
    {
      nombre: 'Moira Saint Amant',
      rol: 'Directora Nivel Primario',
      foto: 'assets/moiraSaintAmant.jpg',
    },
    {
      nombre: 'Laura Ibarra',
      rol: 'Vice directora Nivel Inicial',
      foto: 'assets/autoridades/foto7.jpg',
    },
    {
      nombre: 'Soledad Rodríguez',
      rol: 'Vice directora Nivel Inicial',
      foto: 'assets/autoridades/foto8.jpg',
    },
    {
      nombre: 'Fabiana Gardey',
      rol: 'Vice directora 1° ciclo Nivel Primario',
      foto: 'assets/fabianaGardey.jpg',
    },
    {
      nombre: 'Ma. del Carmen Mendez Villarroel',
      rol: 'Vice directora 2° ciclo Nivel Primario',
      foto: 'assets/mariaDelCarmen.jpg',
    },
    {
      nombre: 'Laura E. Gonzalez',
      rol: 'Vice directora Nivel Secundario',
      foto: 'assets/lauraGonzalez.jpg',
    },
    {
      nombre: 'Valeria Casadio',
      rol: 'Secretaria Nivel Maternal',
      foto: 'assets/autoridades/foto8.jpg',
    },
    {
      nombre: 'Verónica Gattanini',
      rol: 'Secretaria Nivel Inicial',
      foto: 'assets/autoridades/foto8.jpg',
    },
    {
      nombre: 'Silvia Ferrisi',
      rol: 'Secretaria Nivel Primario',
      foto: 'assets/silviaFerrisi.jpg',
    },
    {
      nombre: 'Sebastián Binner',
      rol: 'Secretario Nivel Secundario',
      foto: 'assets/sebastianBinner.jpg',
    },
    {
      nombre: 'Mariana Bertotti',
      rol: 'Coord. Inglés Nivel Inicial',
      foto: 'assets/autoridades/foto8.jpg',
    },
    {
      nombre: 'Elisabeth Coppola',
      rol: 'Coord. Inglés Nivel Primario',
      foto: 'assets/elisabethCoppola.jpg',
    },
    {
      nombre: 'Cynthia Contreras',
      rol: 'Coord. Inglés Nivel Secundario',
      foto: 'assets/autoridades/foto8.jpg',
    },
    {
      nombre: 'Josefina Leonard',
      rol: 'Coord. Equipo de Orientación Escolar',
      foto: 'assets/autoridades/foto8.jpg',
    },
    {
      nombre: 'Leticia Estrada',
      rol: 'Coord. de Ingresos',
      foto: 'assets/autoridades/foto8.jpg',
    },
    {
      nombre: 'Carlos Ballán',
      rol: 'Coord. Ed. Física',
      foto: 'assets/carlosBallan.jpg',
    },
    {
      nombre: 'Mariela Gattanini',
      rol: 'Asistente Dir. Gral y Rep. Legal',
      foto: 'assets/autoridades/foto8.jpg',
    },
    {
      nombre: 'Ma. Estela Blousson',
      rol: 'Coord. Logística Institucional',
      foto: 'assets/autoridades/foto8.jpg',
    },
    {
      nombre: 'Agustín Encina',
      rol: 'Recepción',
      foto: 'assets/agustinEncina.jpg',
    },
  ];
}
