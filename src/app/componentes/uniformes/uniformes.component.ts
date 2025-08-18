import { Component } from '@angular/core';
import { RevealOnScrollDirective } from '@shared/directives/reveal-on-scroll.directive';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-uniformes',
  imports: [RevealOnScrollDirective, CommonModule],
  templateUrl: './uniformes.component.html',
  styleUrl: './uniformes.component.scss',
})
export class UniformesComponent {}
