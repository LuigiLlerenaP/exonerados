import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BuscadorRangoFechas } from '../../components/buscador-rango-fechas/buscador-rango-fechas';
import { SubidaArchivos } from '../../components/subida-archivos/subida-archivos';
import { VistaPreviaCarga } from '../../components/vista-previa-carga/vista-previa-carga';

@Component({
  selector: 'app-masiva',
  imports: [BuscadorRangoFechas, SubidaArchivos, VistaPreviaCarga],
  templateUrl: './masiva.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block fadein  animation-duration-1000  animation-ease-in-out',
  },
})
export class Masiva {}

export default Masiva;
