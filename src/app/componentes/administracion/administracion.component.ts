import { Component } from '@angular/core';
import { RevealOnScrollDirective } from '@shared/directives/reveal-on-scroll.directive';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-administracion',
  imports: [RevealOnScrollDirective, CommonModule],
  templateUrl: './administracion.component.html',
  styleUrl: './administracion.component.scss',
})
export class AdministracionComponent {}
