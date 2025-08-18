import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // 👈 Acordate de esto

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'

})
export class NavbarComponent {
  reloadPage(event: Event) {
    event.preventDefault(); // Previene la navegación automática
    window.location.href = '/'; // Fuerza recarga
  }

  cerrarNavbar() {
    const navbar = document.getElementById('navbarNav');
    if (navbar && navbar.classList.contains('show')) {
      navbar.classList.remove('show');
    }
  }
  
  toggleDropdown(event: MouseEvent, state: boolean) {
    if (window.innerWidth > 992) {
      const target = (event.currentTarget as HTMLElement).closest('.dropdown');
      if (target) {
        if (state) {
          target.classList.add('open');
        } else {
          target.classList.remove('open');
        }
      }
    }
  }
  
}
