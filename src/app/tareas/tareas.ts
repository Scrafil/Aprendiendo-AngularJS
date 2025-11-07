import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { TareasService } from '../tareas';

@Component({
  selector: 'app-tareas',
  standalone: true,
  imports: [NgFor],
  templateUrl: './tareas.html',
  styleUrls: ['./tareas.css']
})
export class TareasComponent {
  tareas: any[];

  constructor(private tareasService: TareasService) {
    this.tareas = this.tareasService.obtenerTareas();
  }

  eliminar(id: number) {
    this.tareasService.eliminarTarea(id);
    this.tareas = this.tareasService.obtenerTareas();
  }
}
