import { Routes } from '@angular/router';
import { InicioComponent } from './inicio/inicio';
import { AcercaComponent } from './acerca/acerca';
import { SaludoComponent } from './saludo/saludo';
import { TareasComponent } from './tareas/tareas';

export const routes: Routes = [
  { path: '', component: InicioComponent },
  { path: 'inicio', component: InicioComponent },
  { path: 'acerca', component: AcercaComponent },
  { path: 'saludo', component: SaludoComponent },
  { path: 'tareas', component: TareasComponent },
  { path: '**', redirectTo: '' }
];
