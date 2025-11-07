import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CapitalizarPipe } from '../capitalizar-pipe';

@Component({
  selector: 'app-saludo',
  standalone: true,
  imports: [FormsModule, CapitalizarPipe],
  templateUrl: './saludo.html',
  styleUrls: ['./saludo.css']
})
export class SaludoComponent {
  nombre = '';
}
