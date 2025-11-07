import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TareasService {
  private tareas = [
    { id: 1, texto: 'Aprender Angular' },
    { id: 2, texto: 'Hacer ejercicio' },
    { id: 3, texto: 'Leer un libro' }
  ];

  obtenerTareas() {
    return this.tareas;
  }

  eliminarTarea(id: number) {
    this.tareas = this.tareas.filter(t => t.id !== id);
  }
}
