import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Contenedor } from '../../../shared/contenedor/contenedor';

@Component({
  selector: 'subida-archivos',
  imports: [Contenedor],
  templateUrl: './subida-archivos.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SubidaArchivos {}
