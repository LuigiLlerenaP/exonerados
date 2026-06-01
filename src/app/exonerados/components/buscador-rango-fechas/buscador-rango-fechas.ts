import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Contenedor } from '../../../shared/contenedor/contenedor';

@Component({
  selector: 'buscador-rango-fechas',
  imports: [Contenedor],
  templateUrl: './buscador-rango-fechas.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BuscadorRangoFechas {}
