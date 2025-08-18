import { Routes } from '@angular/router';
import { HomeComponent } from './componentes/home/home.component';
import { PrimariaComponent } from './componentes/primaria/primaria.component';
import { SecundariaComponent } from './componentes/secundaria/secundaria.component';
import { AutoridadesComponent } from './componentes/autoridades/autoridades.component';
import { InscripcionesComponent } from './componentes/inscripciones/inscripciones.component';
import { MaternalInicialComponent } from './componentes/maternal-inicial/maternal-inicial.component';
import { IdiomasComponent } from './componentes/idiomas/idiomas.component';
import { UniformesComponent } from './componentes/uniformes/uniformes.component';
import { DeportesComponent } from './componentes/deportes/deportes.component';
import { AdministracionComponent } from './componentes/administracion/administracion.component';
import { HistoriaComponent } from './componentes/historia/historia.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Home' },
  {
    path: 'administracion',
    component: AdministracionComponent,
    title: 'Administración',
  },
  { path: 'historia', component: HistoriaComponent, title: 'Historia' },
  {
    path: 'maternal-inicial',
    component: MaternalInicialComponent,
    title: 'Maternal e Inicial',
  },
  { path: 'deportes', component: DeportesComponent, title: 'Deportes' },
  { path: 'primaria', component: PrimariaComponent, title: 'Primaria' },
  { path: 'secundaria', component: SecundariaComponent, title: 'Secundaria' },
  { path: 'idiomas', component: IdiomasComponent, title: 'Idiomas' },
  { path: 'uniformes', component: UniformesComponent, title: 'Uniformes' },
  {
    path: 'autoridades',
    component: AutoridadesComponent,
    title: 'Autoridades',
  },
  {
    path: 'inscripciones',
    component: InscripcionesComponent,
    title: 'Inscripciones',
  },
];
