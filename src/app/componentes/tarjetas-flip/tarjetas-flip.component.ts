import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

export interface Tarjeta {
  imagen: string;
  titulo: string;
  descripcion: string;
  link: string;
}

@Component({
  selector: 'app-tarjetas-flip',
  standalone: true,
  imports: [CommonModule, RouterModule], // ✅ Agregá RouterModule
  templateUrl: './tarjetas-flip.component.html',
  styleUrls: ['./tarjetas-flip.component.scss']
})
export class TarjetasFlipComponent {
  @Input() tarjeta!: Tarjeta;
}
