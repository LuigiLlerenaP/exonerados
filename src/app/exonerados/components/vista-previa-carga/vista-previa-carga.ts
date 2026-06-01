import { Exonerado } from './../../interfaces/exonerado';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Contenedor } from '../../../shared/contenedor/contenedor';
import { TableModule } from 'primeng/table';
import { TablaExoneradosMasivo } from './tabla-exonerados-masivo/tabla-exonerados-masivo';
import { Paginacion } from '../paginacion/paginacion';

export const datos: Exonerado[] = [
  { identificacion: '1712345678', nombre: 'Luigi Llerena', canal: 'Email' },
  { identificacion: '0987654321', nombre: 'Diana Porras', canal: 'SMS' },
];

@Component({
  selector: 'vista-previa-carga',
  imports: [Contenedor, TableModule, TablaExoneradosMasivo, Paginacion],
  templateUrl: './vista-previa-carga.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VistaPreviaCarga {
  exonerados = signal<Exonerado[]>(datos);
}
